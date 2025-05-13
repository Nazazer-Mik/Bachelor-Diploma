import { Job, scheduleJob } from "node-schedule";
import ProjectModel, {
  ProjectDB,
  ProjectStatusDB,
} from "../model/projectModel";
import DateUtils from "../utils/date";

class ScheduleService {
  jobs: any[] = [];

  constructor(jobs: Job[]) {
    if (jobs === undefined) {
      throw new Error(
        "This class can't be created directly! Please use build()."
      );
    }

    this.jobs = jobs;
  }

  static async build() {
    const assessmentProjects = await ProjectModel.getByStatus("assessment");
    const votingProjects = await ProjectModel.getByStatus("voting");

    // In case server wasn't running for some time and scheduled job was missed
    await ScheduleService.changeOutdatedStatus(assessmentProjects, "voting");
    await ScheduleService.changeOutdatedStatus(votingProjects, "ended");

    // Scheduling cron jobs
    const assessmentJobs = await ScheduleService.scheduleCronJobs(
      assessmentProjects,
      "voting"
    );
    const votingJobs = await ScheduleService.scheduleCronJobs(
      votingProjects,
      "ended"
    );

    return new ScheduleService([...assessmentJobs, ...votingJobs]);
  }

  static async scheduleCronJobs(
    projects: ProjectDB[],
    newStatus: ProjectStatusDB
  ) {
    const jobs: Job[] = [];

    projects.map((p) => {
      const edgeDate = ScheduleService.getEdgeDate(p);

      const changeFunc = async () => {
        const projectFresh = await ProjectModel.getOne(Number(p.id));

        // Check if status changed after scheduling.
        // Example: project was cancelled.
        if (p.status === projectFresh.status) {
          await ScheduleService.changeStatus(Number(p.id), newStatus);
          console.log(
            `Status of project ${p.id} changed by cron to be ${newStatus}!`
          );
        }
      };

      const job = scheduleJob(p.id, edgeDate, changeFunc);
      jobs.push(job);
    });

    return jobs;
  }

  static async changeOutdatedStatus(
    projects: ProjectDB[],
    newStatus: ProjectStatusDB
  ) {
    for (const p of projects) {
      const edgeDate = ScheduleService.getEdgeDate(p);

      if (edgeDate < new Date()) {
        await ScheduleService.changeStatus(Number(p.id), newStatus);
        p.status = newStatus;
      }
    }
  }

  static getEdgeDate(p: ProjectDB) {
    if (p.status === "assessment") {
      return DateUtils.getMiddleDate(p.start_date, p.deadline_date);
    } else if (p.status === "voting") {
      return p.deadline_date;
    } else {
      throw new Error(
        "Cron scheduling error! No handler for such status: " + p.status
      );
    }
  }

  static async changeStatus(projectId: number, newStatus: ProjectStatusDB) {
    await ProjectModel.updateProjectStatus(projectId, newStatus);
  }
}

export default ScheduleService;
