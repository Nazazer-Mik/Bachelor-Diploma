import { NextFunction, Request, Response } from "express";
import UserModel, { UserDTO } from "../model/userModel";
import CredentialsValidatorService from "../services/validation-service";
import ValidationError from "../exceptions/validation-error";
import bcrypt from "bcrypt";
import TokenService from "../services/token-service";
import OrganizationModel from "../model/organizationModel";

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
      CredentialsValidatorService.checkOrganization(userData.organization);
      CredentialsValidatorService.checkRole(userData.role);
      const orgId = (await OrganizationModel.getByName(userData.organization))
        .id;

      if (!orgId) {
        throw ValidationError.InvalidUserField("Organization doesn't exist.");
      }

      // Check if user already exists
      const users = await UserModel.getByEmail(userData.email);
      if (users.length > 0) {
        throw ValidationError.InvalidUserField(
          "User with such email already exists."
        );
      }

      // Prepare password, activation link and tokens
      const hashedPassword = await bcrypt.hash(userData.password, 8);
      const activationLink = crypto.randomUUID();
      const tokens = TokenService.generateTokens(
        UserModel.covertToSafe(userData)
      );

      // Insert everything into DB
      const credentials = {
        email: userData.email,
        password: hashedPassword,
        refreshToken: (await tokens).refreshToken,
        activationLink,
      };
      await UserModel.insertFullUser(
        { ...userData, organization: orgId.toString() },
        credentials
      );

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
