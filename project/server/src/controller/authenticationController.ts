import { NextFunction, Request, Response } from "express";
import UserModel, { UserDTO } from "../model/userModel";
import CredentialsValidatorService from "../services/validation-service";
import ValidationError from "../exceptions/validation-error";
import bcrypt from "bcrypt";

interface RegistrerReq {
  userData: UserDTO;
  part: number;
}

export default class AuthenticationController {
  static async registerUser(req: Request, res: Response, next: NextFunction) {
    try {
      const authData: RegistrerReq = req.body;
      const userData: UserDTO = authData.userData;

      // Registration Page 1 - 4 fields
      if (authData.part === 1) {
        CredentialsValidatorService.checkUserRegistrationData(userData);
        res.send("OK");
        return;
      }

      // Registration page 2 - 2 fields
      CredentialsValidatorService.checkRole(userData.role);

      // Check if user already exists
      const users = await UserModel.getByEmail(userData.email);
      if (users.length > 0) {
        throw ValidationError.InvalidUserField(
          "User with such email already exists."
        );
      }

      // Hashing password
      const hashedPassword = await bcrypt.hash(userData.password, 8);

      //

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
