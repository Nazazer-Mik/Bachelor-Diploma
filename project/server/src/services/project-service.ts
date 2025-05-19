import { Response } from "express";
import { CronJobs } from "..";
import PageDTO from "../dtos/pageDTO";
import { SafeUser } from "../dtos/userDTO";
import DBError from "../exceptions/db-error";
import LogicError from "../exceptions/logic-error";
import GroupModel from "../model/groupModel";
import ProjectModel, {
  MemberData,
  Project,
  ProjectDB,
  ProjectOption,
  ProjectStatusDB,
  ReportParams,
  SimpleEntity,
  UserWeight,
} from "../model/projectModel";
import UserModel from "../model/userModel";
import UserWeightsModel from "../model/userWeightsModel";
import VotesModel from "../model/votesModel";
import DateUtils from "../utils/date";
import ScheduleService from "./schedule-service";
import VoteService from "./vote-service";
import PDFDocument from "pdfkit";
import PDFService from "./pdf-service";

class ProjectService {
  // Converting DB status format to the frontend format
  static async transformStatus(
    userId: number,
    projectId: number,
    currentStatus: ProjectStatusDB,
    startDate: Date,
    ownerNotParticipant: boolean = false
  ) {
    if (ownerNotParticipant && currentStatus != "preparation") return "ongoing";

    switch (currentStatus) {
      case "assessment":
        if (Date.now() <= startDate.getTime()) {
          return "upcoming";
        } else {
          const submitted = await UserWeightsModel.checkSubmittedWeights(
            projectId,
            userId
          );

          return submitted ? "reviewed" : currentStatus;
        }
      case "voting":
        const voted = await VotesModel.checkVoted(userId, projectId);
        return voted ? "voted" : "voting";
      default:
        return currentStatus;
    }
  }

  static async getAllCurrentProjects(userId: number, search: string) {
    const projects = await ProjectModel.getAllCurrent(String(search), userId);

    const reformedProjects = await Promise.all(
      projects.map(async (p) => ({
        ...p,
        status: await ProjectService.transformStatus(
          userId,
          Number(p.id),
          p.status,
          p.start_date,
          p.owner_not_participant
        ),
      }))
    );

    return reformedProjects;
  }

  static async getArchivedProjects(
    search: string,
    sort: string,
    pageSize: number,
    pageNumber: number
  ) {
    const projects = await ProjectModel.getArchived(
      search,
      sort,
      pageSize,
      pageNumber
    );

    const totalArchived = await ProjectModel.countTotalAmountArchived(
      String(search)
    );
    const totalPages = Math.ceil(totalArchived / Number(pageSize));

    return { projects, totalPages };
  }

  static async createProject(user: SafeUser, projectData: Project) {
    const userId = (await UserModel.getByEmail(user?.email))[0].id;
    if (!userId) throw DBError.NotFound();

    await ProjectModel.create({
      ...projectData,
      startDate: DateUtils.convertDateToSQLFormat(projectData.startDate),
      endDate: DateUtils.convertDateToSQLFormat(projectData.endDate),
      owner: userId.toString(),
    });
  }

  static async getProjectMembers(projectId: number, pageParams: PageDTO) {
    const { members, total } = await ProjectModel.getMembers(
      projectId,
      pageParams.getPageProps()
    );

    const totalPages = Math.ceil(total / pageParams.pageSize);

    return { members, totalPages };
  }

  static async deleteMembers(projectId: number, userIds: string[]) {
    for (const id of userIds) {
      await ProjectModel.deleteMember(String(projectId), id);
    }
  }

  static async getAvailableEntities(projectId: number, search: string) {
    const groups = await GroupModel.getAllSimple(search);
    const users = await ProjectModel.getAvailableUsers(projectId, search);

    return [...users, ...groups].sort(
      (a: SimpleEntity, b: SimpleEntity) => Number(a.id) - Number(b.id)
    );
  }

  static async addMembers(projectId: number, entities: SimpleEntity[]) {
    const DEFAULT_WEIGHT = 100;

    for (const entity of entities) {
      if (entity.id.includes("group")) {
        const groupId = entity.id.replace("group-", "");
        await ProjectModel.addGroup(projectId, Number(groupId), DEFAULT_WEIGHT);
      } else {
        await ProjectModel.addMember(
          projectId,
          Number(entity.id),
          DEFAULT_WEIGHT
        );
      }
    }
  }

  static async updateMember(projectId: number, newData: MemberData) {
    await ProjectModel.updateMember(
      projectId,
      Number(newData.userId),
      Number(newData.weight)
    );
  }

  static async deleteProject(projectId: number, project: ProjectDB) {
    if (project.status !== "preparation") {
      const msg = "Project can only be deleted on preparation stage!";
      throw LogicError.ConflictAction(msg);
    }

    await ProjectModel.deleteProject(projectId);
  }

  static async publishProject(projectId: number) {
    const DEFAULT_WEIGHT = 100;

    await ProjectModel.publishProject(projectId);

    // Filling user_weights and votes tables with primary values,
    // which users can change later
    const members = await ProjectModel.getAllMembers(projectId);
    const memberIds = members.map((m) => m.id);

    for (let i = 0; i < memberIds.length; i++) {
      for (let j = 0; j < memberIds.length; j++) {
        if (i === j) continue;

        const pair = { voter: memberIds[i], user: memberIds[j] };
        await UserWeightsModel.insertOne(
          projectId,
          Number(pair.voter),
          Number(pair.user),
          DEFAULT_WEIGHT
        );
      }
    }

    await VoteService.createVotes(projectId, memberIds);

    // Scheduling cron jobs to update statuses when reaching deadline
    const project = await ProjectModel.getOne(projectId);

    const assessmentJob = await ScheduleService.scheduleCronJobs(
      [project],
      "voting"
    );
    const votingJob = await ScheduleService.scheduleCronJobs(
      [project],
      "ended"
    );

    (await CronJobs).jobs.push(...assessmentJob, ...votingJob);
  }

  static async getUsersWeights(
    projecId: number,
    userId: number,
    pageParams: PageDTO
  ) {
    const usersWeights = await UserWeightsModel.getUserByVoter(
      projecId,
      userId
    );

    const usersWithNames = await Promise.all(
      usersWeights.map(async (u) => {
        const userFull = (await UserModel.getById(String(u.user_id_fk)))[0];
        return {
          id: u.user_id_fk,
          name: userFull.first_name + " " + userFull.last_name,
          weight: u.weight_from_voter,
        };
      })
    );

    return usersWithNames.filter((u) =>
      u.name.toLowerCase().includes(pageParams.search.toLowerCase())
    );
  }

  static async getUserCoefs(projectId: number): Promise<UserWeight[]> {
    const members = await ProjectModel.getParticipantsWeights(projectId);
    const memberCoefs = [];

    // Loop to find each wn
    for (const m of members) {
      // Weights of current user (m) from each of others
      const weightsFromVoters = await UserWeightsModel.getAssignedWeights(
        projectId,
        m.id
      );

      let sum = 0;

      // Going through weights each user has givn to current one (m)
      weightsFromVoters.map((vw) => {
        const Ti = vw.weight; // Weight from voter to user
        const mi = members.filter((m) => m.id === vw.id)[0].weight; // Weight from project owner to voter

        sum += mi * Ti;
      });

      const wn = sum / weightsFromVoters.length / 100; // Shrinking [0; 10000] to [0; 100]

      memberCoefs.push({ id: m.id, name: m.name, weight: wn });
    }

    return memberCoefs;
  }

  static async calculateOptions(
    projectId: number,
    userCoefs: UserWeight[]
  ): Promise<ProjectOption[]> {
    const options = await ProjectModel.getAllOptions(projectId);

    // Getting score of each option separately
    const optionsWithScores = Promise.all(
      options.map(async (o) => {
        const votes = await ProjectModel.getVotesByOption(o.id);

        let sum = 0;
        votes.forEach((v) => {
          const userCoef = userCoefs.filter((uc) => uc.id == v.user_id)[0]
            .weight;
          sum += v.score * userCoef;
        });

        return {
          id: o.id,
          title: o.title,
          description: o.description,
          score: sum,
        };
      })
    );

    return optionsWithScores;
  }

  static async convertOptionsToPercents(options: ProjectOption[]) {
    const total = options
      .map((o) => Number(o.score))
      .reduce<number>((acc: number, val: number) => acc + val, 0);
    return options.map((o) => ({
      ...o,
      score: Math.round((Number(o.score) / total) * 1000) / 10,
    }));
  }

  static async getFinalOption(projectId: number, status: ProjectStatusDB) {
    if (status === "cancelled") return "None";

    // Get Wns for each participant
    const userCoefs = await ProjectService.getUserCoefs(projectId);
    // Using main formula to count voices
    const options = await ProjectService.calculateOptions(projectId, userCoefs);

    const optionsSorted = options.sort(
      (a, b) => Number(b.score) - Number(a.score)
    );

    // if (optionsSorted[0].score === optionsSorted[1].score) {
    // return "Draw";
    // } else {
    return optionsSorted[0].title;
    // }
  }

  static async generateFile(res: Response, params: ReportParams) {
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=report.pdf");

    const doc = new PDFDocument({
      autoFirstPage: true,
      size: "A4",
      layout: "portrait",
      margin: 50,
      // font: "Open Sans",
    });
    doc.pipe(res);

    PDFService.writeHeader(doc);

    // General Project Information
    if (params.overview === "true") {
      const overview = await ProjectModel.getOne(Number(params.id));
      PDFService.writeOverview(
        doc,
        overview.name,
        overview.description,
        overview.creation_date as Date,
        overview.start_date,
        overview.deadline_date
      );

      if (params.reportType === "full") {
        const owner = (await UserModel.getById(overview.owner_fk as string))[0];
        PDFService.addOwnerLine(doc, `${owner.first_name} ${owner.last_name}`);
      }

      PDFService.addSeparationLine(doc);
    }

    // List of partiicpants with weights and voting status
    if (params.participants === "true") {
      const participantsRaw = await ProjectModel.getParticipantsReport(
        params.id
      );
      const userWeights = await ProjectService.getUserCoefs(params.id);
      const participants = participantsRaw
        .map((p) => ({
          ...p,
          weight: userWeights.filter((u) => u.id === p.id)[0].weight,
        }))
        .sort((a, b) => b.weight - a.weight);

      PDFService.addParticipants(doc, participants);

      if (params.reportType === "full") {
        const matchingProject = (await ProjectModel.getProjectsEnded("")).find(
          (p) => p.id === params.id
        );

        const totalParticipants = matchingProject?.participants;
        PDFService.writeTotalParticipants(doc, totalParticipants);
      }

      PDFService.addSeparationLine(doc);
    }

    // List of project options
    if (params.options === "true") {
      const options = await ProjectModel.getAllOptions(params.id);
      PDFService.writeOptions(doc, options);
      PDFService.addSeparationLine(doc);
    }

    // List of options with titles only and % results
    if (params.results === "true") {
      const userWeights = await ProjectService.getUserCoefs(params.id);
      const results = await ProjectService.calculateOptions(
        params.id,
        userWeights
      );
      const resultsPercents = (
        await ProjectService.convertOptionsToPercents(results)
      ).sort((a, b) => b.score - a.score);

      PDFService.writeResults(doc, resultsPercents);
      PDFService.addSeparationLine(doc);
    }

    doc.end();
  }
}

export default ProjectService;
