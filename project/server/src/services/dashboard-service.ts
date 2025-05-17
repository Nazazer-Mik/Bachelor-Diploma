import ProjectService from "./project-service";

class DashboardService {
  static async getProjectsToStatuses(userId: number) {
    const statuses = ["upcoming", "assessment", "reviewed", "voting", "voted"];

    const projects = await ProjectService.getAllCurrentProjects(userId, "");
    const statusesList = projects.map((p) => p.status);
    return statuses.map((s) => ({
      status: s[0].toUpperCase() + s.slice(1),
      quantity: statusesList.filter((sl) => sl === s).length,
    }));
  }
}

export default DashboardService;
