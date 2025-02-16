import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import CredentialsValidatorService from "../services/validation-service";
import ValidationError from "../exceptions/validation-error";
import bcrypt from "bcrypt";
import TokenService from "../services/token-service";
import OrganizationModel from "../model/organizationModel";
import UserDTO from "../dtos/userDTO";
import CredentialsDTO from "../dtos/credentialsDTO";

export interface UserInput {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: string;
  organization: string; // Name (Not ID)
}

interface RegistrerReq {
  userData: UserInput;
  part: number;
}

export default class AuthenticationController {
  static async registerUser(req: Request, res: Response, next: NextFunction) {
    try {
      const authData: RegistrerReq = req.body;
      const userDTO: UserDTO = new UserDTO(authData.userData);

      CredentialsValidatorService.checkUserRegistrationData(
        userDTO,
        authData.part
      );

      // Registration Part 1 success - continue filling form
      if (authData.part === 1) {
        res.send("OK");
        return;
      }

      // Registration part 2 - complete process
      userDTO.organizationId = (
        await OrganizationModel.getByName(userDTO.organizationName)
      ).id;
      if (!userDTO.organizationId) {
        throw ValidationError.InvalidUserField("Organization doesn't exist.");
      }

      // Check if user already exists
      const users = await UserModel.getByEmail(userDTO.email);
      if (users.length > 0) {
        throw ValidationError.InvalidUserField(
          "User with such email already exists."
        );
      }

      // Prepare password and activation link
      const hashedPassword = await bcrypt.hash(userDTO.password, 8);
      const activationLink = crypto.randomUUID();

      // Insert everything into DB (Transaction)
      const credentialsDTO = new CredentialsDTO({
        email: userDTO.email,
        password: hashedPassword,
        activationLink,
      });
      await UserModel.insertFullUser(userDTO, credentialsDTO);

      res.send("OK");
    } catch (e) {
      console.log("Registration Error: " + e);
      next(e);
    }
  }
}

// For LOGIN ONLY
// const tokens = await TokenService.generateTokens(userDTO.toSafe());

// res.cookie("refreshToken", tokens.refreshToken, {
//     httpOnly: true,
//     maxAge: 1000 * 3600 * 24 * 30,
//   }); // 30d
