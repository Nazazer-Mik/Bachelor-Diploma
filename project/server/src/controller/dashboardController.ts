import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import GroupModel from "../model/groupModel";
import ProjectModel from "../model/projectModel";

export default class DashboardController {
  static async getStatistics(req: Request, res: Response, next: NextFunction) {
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

      res.status(200).json({
        general: {
          users,
          unapprovedUsers,
          groups,
          currentProjects,
          totalProjects,
          avgProjectLength,
        },
      });
    } catch (e) {
      next(e);
    }
  }
}
