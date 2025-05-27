import { NextFunction, Request, Response } from "express";
import ApiError from "../exceptions/api-error";
import TokenService from "../services/token-service";
import { SafeUser } from "../dtos/userDTO";
import UserModel from "../model/userModel";

export interface AuthFullUser extends SafeUser {
  organizationId: number;
  id: number;
}

export interface AuthRequest extends Request {
  user?: AuthFullUser;
}

export default async function AuthMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader) {
      return next(ApiError.UnauthorizedError());
    }

    const accessToken = authorizationHeader.split(" ")[1];
    if (!accessToken) {
      return next(ApiError.UnauthorizedError());
    }

    const userData = (await TokenService.validateAccessToken(
      accessToken
    )) as SafeUser;
    if (!userData) {
      return next(ApiError.UnauthorizedError());
    }

    const userWithOrg = (await UserModel.getByEmail(userData.email))[0];

    req.user = {
      ...userData,
      id: userWithOrg.id as number,
      organizationId: userWithOrg.organization_fk as number,
    };
    next();
  } catch (e) {
    return next(ApiError.UnauthorizedError());
  }
}
