import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import ValidationError from "../exceptions/validation-error";
import { AuthRequest } from "../middlewares/auth-middleware";
import ApiError from "../exceptions/api-error";
import CredentialsModel from "../model/credentialsModel";
import UserDTO from "../dtos/userDTO";
import DBError from "../exceptions/db-error";

export default class UserController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { pageSize, pageNumber, sort, search } = req.query;

      if (!pageNumber || !pageSize) {
        throw ValidationError.InvalidReqParams();
      }

      const users = await UserModel.getPagesMainData(
        Number(pageNumber),
        Number(pageSize),
        String(sort),
        String(search)
      );
      const usersConverted = users.map((u) => ({
        id: u.id,
        fullName: u.first_name + " " + u.last_name,
        email: u.email_fk,
        role: u.role,
      }));

      const totalUsers = await UserModel.countTotalAmount(String(search));
      const totalPages = Math.ceil(totalUsers / Number(pageSize));

      res.status(200).json({
        users: usersConverted,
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

        const userData = (await UserModel.getByEmail(user.email))[0];
        const userDTO = new UserDTO(userData);

        res.status(200).json(userDTO.toFull());
        return;
      }

      const userData = await UserModel.getById(id);
      if (userData.length === 0) {
        throw DBError.NotFound();
      }

      const approved = await CredentialsModel.checkApproved(
        userData[0].email_fk as string
      );

      const userDTO = new UserDTO(userData[0]);

      res.status(200).json({ ...userDTO.toFull(), approved });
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

      await CredentialsModel.approve(userData[0].email_fk as string);

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
