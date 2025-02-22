import { NextFunction, Request, Response } from "express";
import OrganizationModel from "../model/organizationModel";
import DBError from "../exceptions/db-error";

export default class OrganizationController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const organizations = await OrganizationModel.getAll();
      res.status(200).json({ organizations });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      if (!id) throw DBError.NotFound();

      const organization = await OrganizationModel.getById(Number(id));
      res.status(200).json(organization);
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
