import { NextFunction, Request, Response } from "express";
import ProjectModel, {
  MemberData,
  Project,
  SimpleEntity,
} from "../model/projectModel";
import ValidationError from "../exceptions/validation-error";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";
import UserModel from "../model/userModel";
import DBError from "../exceptions/db-error";
import PermissionsError from "../exceptions/permissions-error";
import PageDTO from "../dtos/pageDTO";
import ProjectService from "../services/project-service";
import UserWeightsModel from "../model/userWeightsModel";
import VotesModel from "../model/votesModel";
import PDFDocument from "pdfkit";

export default class ProjectController {
  static async #getUserId(req: AuthRequest) {
    const user = req.user as SafeUser;

    const userId = (await UserModel.getByEmail(user?.email))[0].id;
    if (!userId) throw DBError.NotFound();

    return userId;
  }

  static #getProjectId(req: AuthRequest) {
    const projectId = Number(req.params.id);
    if (!projectId) {
      throw ValidationError.InvalidReqParams();
    }

    return projectId;
  }

  static async #getIds(req: AuthRequest) {
    const projectId = ProjectController.#getProjectId(req);
    const userId = await ProjectController.#getUserId(req);

    return { projectId, userId };
  }

  static async #checkUserOwner(projectId: number, userId: number) {
    const project = await ProjectModel.getOne(projectId);

    if (
      project.status === "preparation" &&
      project.owner_fk !== String(userId)
    ) {
      throw PermissionsError.ContentPermissions();
    }

    return project;
  }

  static async #checkUserParticipant(projectId: number, userId: number) {
    if (!ProjectModel.checkParticipant(projectId, userId)) {
      throw PermissionsError.ContentPermissions();
    }
  }

  static async getAllCurrentProjects(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = await ProjectController.#getUserId(req);
      const { search } = req.query || "";

      const projects = await ProjectService.getAllCurrentProjects(
        userId,
        String(search)
      );

      res.status(200).json({ projects });
    } catch (e) {
      next(e);
    }
  }

  static async getProjectById(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);

      const project = await ProjectController.#checkUserOwner(
        projectId,
        userId
      );

      const owner_not_participant = await ProjectModel.checkOwnerNotParticipant(
        projectId,
        userId
      );

      const status = await ProjectService.transformStatus(
        userId,
        projectId,
        project.status,
        project.start_date,
        owner_not_participant
      );

      res.status(200).json({
        name: project.name,
        description: project.description,
        startDate: project.start_date,
        endDate: project.deadline_date,
        status,
        owner: Number(project.owner_fk) == userId,
      });
    } catch (e) {
      next(e);
    }
  }

  static async getArchivedProjects(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { search, sort, pageSize, pageNumber } = req.query;

      const { projects, totalPages } = await ProjectService.getArchivedProjects(
        String(search),
        String(sort),
        Number(pageSize),
        Number(pageNumber)
      );

      // Adding final options (results of polls)
      const fullProjects = await Promise.all(
        projects.map(async (p) => ({
          ...p,
          finalOption: await ProjectService.getFinalOption(p.id, p.status),
        }))
      );

      res.status(200).json({ projects: fullProjects, totalPages });
    } catch (e) {
      next(e);
    }
  }

  static async createProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectData = req.body as Project;

      await ProjectService.createProject(user, projectData);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getMembers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const pageParams = new PageDTO(req.query);
      await ProjectController.#checkUserOwner(projectId, userId);

      const { members, totalPages } = await ProjectService.getProjectMembers(
        projectId,
        pageParams
      );

      res.status(200).json({ members, totalPages });
    } catch (e) {
      next(e);
    }
  }

  static async deleteMembers(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const userIdsToDelete = req.body.userIds as string[];
      await ProjectController.#checkUserOwner(projectId, userId);

      await ProjectService.deleteMembers(projectId, userIdsToDelete);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  // Enities who can be added to the Project, who are not there yet
  // Entity can be a User or a Group
  static async getAvailableEntities(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const search = req.query.search as string;
      await ProjectController.#checkUserOwner(projectId, userId);

      const entities = await ProjectService.getAvailableEntities(
        projectId,
        search
      );

      res.status(200).json(entities);
    } catch (e) {
      next(e);
    }
  }

  static async addMembers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const entities = req.body.entities as SimpleEntity[];

      await ProjectController.#checkUserOwner(projectId, userId);
      await ProjectService.addMembers(projectId, entities);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async updateMember(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const newData = req.body.data as MemberData;

      await ProjectController.#checkUserOwner(projectId, userId);
      await ProjectService.updateMember(projectId, newData);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async deleteProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const project = await ProjectController.#checkUserOwner(
        projectId,
        userId
      );

      await ProjectService.deleteProject(projectId, project);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async publishProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserOwner(projectId, userId);

      await ProjectService.publishProject(projectId);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getUsersWeights(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const pageParams = new PageDTO(req.query);

      const usersWeights = await ProjectService.getUsersWeights(
        projectId,
        userId,
        pageParams
      );

      res.status(200).json(usersWeights);
    } catch (e) {
      next(e);
    }
  }

  static async putUsersWeights(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      const { id, weight } = req.body.data;

      await UserWeightsModel.updateUserWeight(projectId, userId, id, weight);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async submitUsersWeights(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);

      await UserWeightsModel.submitWeights(projectId, userId);
      const ready_for_voting = await UserWeightsModel.checkEveryoneSubmitted(
        projectId
      );
      if (ready_for_voting) {
        await ProjectModel.updateProjectStatus(projectId, "voting");
      }

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async createOption(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserOwner(projectId, userId);
      const optionData = req.body as { title: string; description: string };

      await ProjectModel.createOption(
        projectId,
        optionData.title,
        optionData.description
      );

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getAllOptions(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);

      const options = await ProjectModel.getAllOptions(projectId);

      res.status(200).json(options);
    } catch (e) {
      next(e);
    }
  }

  static async deleteOption(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserOwner(projectId, userId);
      const id = req.query.id;

      await ProjectModel.deleteOption(projectId, Number(id));

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getAllVotes(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserParticipant(projectId, userId);

      const votes = await ProjectModel.getAllVotes(projectId, userId);

      res.status(200).json(votes);
    } catch (e) {
      next(e);
    }
  }

  static async updateVote(req: AuthRequest, res: Response, next: NextFunction) {
    type VoteUpdate = {
      id: number;
      score: number;
    };

    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserParticipant(projectId, userId);

      const data = req.body.data as VoteUpdate;

      await VotesModel.updateVote(userId, data.id, data.score);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async submitVote(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserParticipant(projectId, userId);

      await ProjectModel.submitVote(projectId, userId);
      const everyone_submitted = await ProjectModel.checkEveryoneVoted(
        projectId
      );

      if (everyone_submitted) {
        await ProjectModel.updateProjectStatus(projectId, "ended");
      }

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async cancelProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserOwner(projectId, userId);

      await ProjectModel.updateProjectStatus(projectId, "cancelled");

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getFinishedProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { projectId, userId } = await ProjectController.#getIds(req);

      const projectDetails = await ProjectModel.getOne(projectId);
      const details = {
        name: projectDetails.name,
        description: projectDetails.description,
        startDate: projectDetails.start_date,
        endDate: projectDetails.deadline_date,
        status: projectDetails.status,
      };

      if (projectDetails.status === "cancelled") {
        res.status(200).json({ details });
        return;
      }

      const participants = await ProjectModel.getParticipantsNumber(projectId);

      // Get Wns for each participant
      const userCoefs = await ProjectService.getUserCoefs(projectId);
      // Using main formula to count voices
      const options = await ProjectService.calculateOptions(
        projectId,
        userCoefs
      );

      // [0; 10000] => [0; 100]
      const optionsPercentScore = await ProjectService.convertOptionsToPercents(
        options
      );

      // Add how much user put on each one
      const userTake = await ProjectModel.getUserVotes(projectId, userId);
      const optionsFull = optionsPercentScore.map((o) => ({
        ...o,
        vote: userTake.filter((ut) => ut.option_id === o.id)[0].score,
      }));

      res.status(200).json({
        details,
        participantsNumber: {
          voted: participants.voted,
          total: participants.total,
        },
        topUsers: userCoefs.sort((a, b) => b.weight - a.weight).slice(0, 3),
        options: optionsFull,
      });
    } catch (e) {
      next(e);
    }
  }

  static async getProjectsForReports(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const search = req.query.search as string;
      const projects = await ProjectModel.getProjectsEnded(search);
      res.status(200).json(projects);
    } catch (e) {
      next(e);
    }
  }

  static async generateReports(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    interface ReportParams {
      ids: string[];
      reportType: "full" | "shallow";
      reportFormat: "pdf" | "excel";
      overview: boolean;
      options: boolean;
      participants: boolean;
      results: boolean;
    }

    try {
      const params = req.query as unknown as ReportParams;

      console.log(params);

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", "attachment; filename=report.pdf");

      // -------------------------------------------------------------
      const doc = new PDFDocument({
        autoFirstPage: true,
        size: "A4",
        layout: "portrait",
        // font: "Open Sans",
      });

      doc.pipe(res);

      doc.text("Hello world");

      doc.end();
      // -------------------------------------------------------------
    } catch (e) {
      next(e);
    }
  }
}
