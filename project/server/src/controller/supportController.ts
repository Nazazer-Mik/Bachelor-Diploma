import { NextFunction, Request, Response } from "express";
import MailService from "../services/mail-service";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";

interface InputData {
  subject: string;
  description: string;
  urgent: string;
}

export default class SupportController {
  static async sendSupportEmail(
    req: Request,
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

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
