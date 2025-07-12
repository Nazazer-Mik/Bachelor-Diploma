import { NextFunction, Request, Response } from "express";
import UserModel from "../model/userModel";
import CredentialsValidatorService from "../services/validation-service";
import ValidationError from "../exceptions/validation-error";
import bcrypt, { compare } from "bcrypt";
import TokenService from "../services/token-service";
import OrganizationModel from "../model/organizationModel";
import UserDTO from "../dtos/userDTO";
import CredentialsDTO from "../dtos/credentialsDTO";
import CredentialsModel, { Credentials } from "../model/credentialsModel";
import ApiError from "../exceptions/api-error";
import MailService from "../services/mail-service";
import { AuthRequest } from "../middlewares/auth-middleware";
import LogsModel from "../model/logModel";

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
    const logReg = async (authData: RegistrerReq, success: boolean) => {
      const userData = authData.userData;
      await LogsModel.createLogAnonymous(
        `Client ${userData.first_name} ${
          userData.last_name
        } with email address ${userData.email} ${
          success ? "completed" : "failed"
        } part ${authData.part} of registration.`
      );
    };

    const authData: RegistrerReq = req.body;

    try {
      const userDTO: UserDTO = new UserDTO(authData.userData);

      CredentialsValidatorService.checkUserRegistrationData(
        userDTO,
        authData.part
      );

      // Registration Part 1 success - continue filling form
      if (authData.part === 1) {
        await logReg(authData, true);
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
      const users = await UserModel.getByEmail(userDTO.email.toLowerCase());
      if (users.length > 0) {
        throw ValidationError.InvalidUserField(
          "User with such email already exists."
        );
      }

      // Prepare password and activation link
      const hashedPassword = await bcrypt.hash(userDTO.password, 8);
      const activationLink = crypto.randomUUID();

      // Send activation email
      const mailClient = new MailService();
      await mailClient.sendActivationMail(
        userDTO.email,
        `${process.env.API_URL}/authentication/activate/${activationLink}`,
        userDTO.first_name
      );

      // Insert everything into DB (Transaction)
      const credentialsDTO = new CredentialsDTO({
        email: userDTO.email.toLowerCase(),
        hashedPassword,
        activationLink,
      });
      await UserModel.insertFullUser(userDTO, credentialsDTO);

      await logReg(authData, true);

      res.send("OK");
    } catch (e) {
      console.log("Registration Error: " + e);
      await logReg(authData, false);

      if (e instanceof Error) {
        console.log(e.name);
        console.log(e.message);
      }

      next(e);
    }
  }

  static async loginUser(req: Request, res: Response, next: NextFunction) {
    const credentialsDTO = new CredentialsDTO(req.body);

    try {
      // Validate format
      CredentialsValidatorService.checkUserLoginData(credentialsDTO);

      // Check user exists
      const credentialsRecords = await CredentialsModel.getByEmail(
        credentialsDTO.email
      );
      if (credentialsRecords.length === 0) {
        throw ValidationError.InvalidUserField(
          "This email address is not registered."
        );
      }

      // Check passwords match
      const record: Credentials = credentialsRecords[0];
      const passwordsSame = await bcrypt.compare(
        credentialsDTO.password as string,
        record.password as string
      );

      if (!passwordsSame) {
        throw ValidationError.InvalidUserField(
          "Invalid syntax of credentials."
        );
      }

      // Check user confirmed email address
      if (!record.active) {
        throw ApiError.EmailNotVerified();
      }

      // Check user is approved by org
      if (!record.approved) {
        throw ApiError.AccountNotApproved();
      }

      // Get user data
      const userDTO = new UserDTO(
        (await UserModel.getByEmail(credentialsDTO.email))[0]
      );

      // Generate tokens and save refreshToken
      const tokens = await TokenService.generateTokens(userDTO.toSafe());
      await TokenService.saveToken(credentialsDTO.email, tokens.refreshToken);

      await LogsModel.createLogAnonymous(
        `${userDTO.first_name} ${userDTO.last_name} (${userDTO.email}) logged in to the portal.`
      );

      res.cookie("refreshToken", tokens.refreshToken, {
        httpOnly: true,
        maxAge: 1000 * 3600 * 24 * 7,
      }); // 7 days

      res
        .status(200)
        .json({ userData: userDTO.toSafe(), accessToken: tokens.accessToken });
    } catch (e) {
      console.log("Login Error: " + e);
      await LogsModel.createLogAnonymous(
        `User ${credentialsDTO.email} failed to log in to online portal.`
      );
      next(e);
    }
  }

  static async logoutUser(req: AuthRequest, res: Response, next: NextFunction) {
    const email = req.user?.email;

    try {
      if (email) {
        await TokenService.removeToken(email);
      }
      await LogsModel.createLogAnonymous(
        `User ${email} logged out of online portal.`
      );

      res.send("OK");
    } catch (e) {
      console.log("Logout Error: " + e);
      await LogsModel.createLogAnonymous(
        `User ${email} failed to log out of online portal.`
      );
      next(e);
    }
  }

  static async activateUser(req: Request, res: Response, next: NextFunction) {
    const activationLink = req.params.link as string;

    try {
      if (!activationLink) {
        throw ApiError.InvalidActivationLink();
      }

      await CredentialsModel.activateUser(activationLink);

      await LogsModel.createLogAnonymous(
        `User activated account with link ${activationLink}.`
      );

      res.redirect(process.env.CLIENT_ADDRESS + "/login");
    } catch (e) {
      console.log("Logout Error: " + e);
      await LogsModel.createLogAnonymous(
        `User failed to activate account with link ${activationLink}.`
      );
      next(e);
    }
  }

  static async refreshToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.cookies;

      if (!refreshToken) {
        throw ApiError.UnauthorizedError();
      }

      const payload = await TokenService.validateRefreshToken(refreshToken);
      const credentials = await CredentialsModel.getCredentialsByRefreshToken(
        refreshToken
      );

      if (!payload || !credentials) {
        throw ApiError.UnauthorizedError();
      }

      const userFromDb = (await UserModel.getByEmail(credentials.email))[0];
      const userDTO = new UserDTO(userFromDb);
      const tokens = await TokenService.generateTokens(userDTO.toSafe());
      await CredentialsModel.replaceRefreshToken(
        userDTO.email,
        tokens.refreshToken
      );

      res.cookie("refreshToken", tokens.refreshToken, {
        httpOnly: true,
        maxAge: 1000 * 3600 * 24 * 7,
      }); // 7 days

      res
        .status(200)
        .json({ userData: userDTO.toSafe(), accessToken: tokens.accessToken });
    } catch (e) {
      console.log("Refresh Token Error: " + e);
      next(e);
    }
  }

  static async changeUserData(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    const type = req.body.type;
    const user = req.user;

    try {
      if (!user) {
        throw ApiError.UnauthorizedError();
      }

      switch (type) {
        case "password":
          const newPassword = req.body.password;
          CredentialsValidatorService.checkPassword(newPassword);

          const encryptedPassword = await bcrypt.hash(newPassword, 8);
          await CredentialsModel.updatePassword(user.email, encryptedPassword);
          await LogsModel.createLog(
            user.id,
            `User ### has changed their password.`
          );
          break;
        case "role":
          const newRole = req.body.role;
          CredentialsValidatorService.checkRole(newRole);
          await CredentialsModel.updateRole(user.email, newRole);
          await LogsModel.createLog(
            user.id,
            `User ### has changed their role.`
          );
          break;
        case "email":
          const newEmail = req.body.email;

          CredentialsValidatorService.checkEmail(newEmail);
          await CredentialsModel.updateEmail(user.email, newEmail);

          // Update refresh token with new email
          const userUpdated = (await UserModel.getByEmail(newEmail))[0];
          const userDTO = new UserDTO(userUpdated);

          const tokens = await TokenService.generateTokens(userDTO.toSafe());
          await TokenService.saveToken(newEmail, tokens.refreshToken);

          await LogsModel.createLog(
            user.id,
            `User ### has changed their email.`
          );

          res.cookie("refreshToken", tokens.refreshToken, {
            httpOnly: true,
            maxAge: 1000 * 3600 * 24 * 7,
          }); // 7 days
          break;
        case "name":
          const newFirstName = req.body.firstName;
          const newLastName = req.body.lastName;
          CredentialsValidatorService.checkName(newFirstName, "Fisrt");
          CredentialsValidatorService.checkName(newLastName, "Last");
          await CredentialsModel.updateFullName(
            user.email,
            newFirstName,
            newLastName
          );

          await LogsModel.createLog(
            user.id,
            `User ### has changed their name.`
          );
          break;
      }

      res.send("OK");
    } catch (e) {
      console.log("Change Error: " + e);
      await LogsModel.createLog(
        user?.id as number,
        `User ### has failed to change their ${type}.`
      );
      next(e);
    }
  }
}
