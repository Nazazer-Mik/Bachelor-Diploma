import { NextFunction, Request, Response } from "express";
import ProjectModel from "../model/projectModel";
import ValidationError from "../exceptions/validation-error";

export default class ProjectController {
  static async getAllProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const { search } = req.query;

      const projects = await ProjectModel.getAll(String(search));

      res.status(200).json({ projects });
    } catch (e) {
      next(e);
    }
  }

  static async getProjectById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!id) {
        throw ValidationError.InvalidReqParams();
      }

      const project = await ProjectModel.getOne(id);
      res.status(200).json({ project });
    } catch (e) {
      next(e);
    }
  }

  static async getArchivedProjects(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { search, sort } = req.query;

      const projects = await ProjectModel.getArchived(
        String(search),
        String(sort)
      );

      res.status(200).json({ projects });
    } catch (e) {
      next(e);
    }
  }
}
