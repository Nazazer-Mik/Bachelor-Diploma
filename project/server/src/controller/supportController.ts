import { NextFunction, Request, Response } from "express";
import MailService from "../services/mail-service";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";
import LogsModel from "../model/logModel";

interface InputData {
  subject: string;
  description: string;
  urgent: string;
}

export default class SupportController {
  static async sendSupportEmail(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const details = req.body as InputData;
      const userData = (req as AuthRequest).user as SafeUser;
      const mailClient = new MailService();

      await mailClient.sendSupportEmail(
        details.subject,
        details.description,
        details.urgent,
        userData
      );

      await LogsModel.createLog(
        req.user?.id as number,
        `User ### sent support request.`
      );
      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLog(
        req.user?.id as number,
        `There was an issue sending support request by user ###.`
      );
      next(e);
    }
  }
}
