import { NextFunction, Response } from "express";
import UserModel from "../model/userModel";
import GroupModel from "../model/groupModel";
import ProjectModel from "../model/projectModel";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";
import DBError from "../exceptions/db-error";
import DashboardService from "../services/dashboard-service";

export default class DashboardController {
  static async #getUserId(req: AuthRequest) {
    const user = req.user as SafeUser;

    const userId = (await UserModel.getByEmail(user?.email))[0].id;
    if (!userId) throw DBError.NotFound();

    return userId;
  }

  static async getStatistics(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const organizationId = req.user?.organizationId as number;
      const users = await UserModel.countTotalAmount("", organizationId);
      const unapprovedUsers = await UserModel.countUnapprovedUsers(
        organizationId
      );
      const groups = await GroupModel.getTotalNumber(organizationId);
      const currentProjects = Number(
        await ProjectModel.countTotalAmountCurrent("", organizationId)
      );
      const totalProjects =
        Number(
          await ProjectModel.countTotalAmountArchived("", organizationId)
        ) + currentProjects;
      const avgProjectLength =
        Math.round((await ProjectModel.getAvgLength(organizationId)) * 10) / 10;

      // Preparing data for Projects By Statuses chart
      const userId = await DashboardController.#getUserId(req);
      const projectsStatuses = await DashboardService.getProjectsToStatuses(
        userId
      );

      // Preparing data for Project Creation Timeline chart
      const projectsTimeline = await ProjectModel.getProjectsPerDay(
        organizationId
      );

      res.status(200).json({
        general: {
          users,
          unapprovedUsers,
          groups,
          currentProjects,
          totalProjects,
          avgProjectLength,
        },
        projectsStatuses,
        projectsTimeline,
      });
    } catch (e) {
      next(e);
    }
  }
}
