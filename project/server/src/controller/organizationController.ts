import { NextFunction, Request, Response } from "express";
import OrganizationModel from "../model/organizationModel";

export default class OrganizationController {
  static async getAllOrganzations(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const organizations = await OrganizationModel.getAll();
      res.status(200).json({ organizations });
    } catch (e) {
      next(e);
    }
  }
}
