import { NextFunction, Request, Response } from "express";
import { UserDTO } from "../model/userModel";
import CredentialsValidatorService from "../services/validation-service";

export default class AuthenticationController {
  static async registerUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userData: UserDTO = req.body;
      CredentialsValidatorService.checkUserRegistrationData(userData);

      res.status(200).json({});
    } catch (e) {
      next(e);
    }
  }
}
