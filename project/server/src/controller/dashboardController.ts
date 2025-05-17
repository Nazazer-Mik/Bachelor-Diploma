import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import GroupModel from "../model/groupModel";
import ProjectModel from "../model/projectModel";
import ProjectController from "./projectController";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";
import DBError from "../exceptions/db-error";
import ProjectService from "../services/project-service";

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
      const users = await UserModel.countTotalAmount("");
      const unapprovedUsers = await UserModel.countUnapprovedUsers();
      const groups = await GroupModel.getTotalNumber();
      const currentProjects = Number(
        await ProjectModel.countTotalAmountCurrent("")
      );
      const totalProjects =
        Number(await ProjectModel.countTotalAmountArchived("")) +
        currentProjects;
      const avgProjectLength =
        Math.round((await ProjectModel.getAvgLength()) * 10) / 10;

      // Preparing data for Projects By Statuses chart
      const statuses = [
        "upcoming",
        "assessment",
        "reviewed",
        "voting",
        "voted",
      ];

      const userId = await DashboardController.#getUserId(req);
      const projects = await ProjectService.getAllCurrentProjects(userId, "");
      const statusesList = projects.map((p) => p.status);
      const projectsStatuses = statuses.map((s) => ({
        status: s[0].toUpperCase() + s.slice(1),
        quantity: statusesList.filter((sl) => sl === s).length,
      }));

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
      });
    } catch (e) {
      next(e);
    }
  }
}
