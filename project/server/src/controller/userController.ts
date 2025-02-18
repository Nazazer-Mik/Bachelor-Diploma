import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import ValidationError from "../exceptions/validation-error";

export default class UserController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { pageSize, pageNumber } = req.query;

      if (!pageNumber || !pageSize) {
        throw ValidationError.InvalidReqParams();
      }

      const users = await UserModel.getPagesMainData(
        Number(pageNumber),
        Number(pageSize)
      );
      const usersConverted = users.map((u) => ({
        id: u.id,
        fullName: u.first_name + " " + u.last_name,
        email: u.email_fk,
        role: u.role,
      }));

      res.status(200).json(usersConverted);
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
