import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import ValidationError from "../exceptions/validation-error";
import { AuthRequest } from "../middlewares/auth-middleware";
import ApiError from "../exceptions/api-error";
import DBError from "../exceptions/db-error";
import UserService from "../services/user-service";
import LogsModel from "../model/logModel";

export default class UserController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = req.user;

      const { pageSize, pageNumber, sort, search } = req.query;

      if (!pageNumber || !pageSize) {
        throw ValidationError.InvalidReqParams();
      }

      const { users, totalPages } = await UserService.getAll(
        Number(pageNumber),
        Number(pageSize),
        String(sort),
        String(search),
        user?.organizationId as number
      );

      res.status(200).json({
        users,
        totalPages,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async getOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;

      if (id === "self") {
        const user = req.user;
        if (!user) throw ApiError.UnauthorizedError();

        const userData = await UserService.getByEmail(user.email);

        res.status(200).json(userData);
        return;
      }

      const userData = await UserService.getById(id);
      res.status(200).json(userData);
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async approve(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;

      const userData = await UserModel.getById(id);
      if (userData.length === 0) {
        throw DBError.NotFound();
      }

      await UserService.approveUser(userData[0]);

      await LogsModel.createLog(
        req.user?.id as number,
        `User ${userData[0].first_name} ${userData[0].last_name} (${userData[0].id}) was approved by ###.`
      );
      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLog(
        req.user?.id as number,
        `There was an error approving user with ID ${req.params.id} by ###.`
      );
      next(e);
    }
  }
}
