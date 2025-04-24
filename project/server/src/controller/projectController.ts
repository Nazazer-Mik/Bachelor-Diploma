import { NextFunction, Request, Response } from "express";
import ProjectModel, { Project } from "../model/projectModel";
import ValidationError from "../exceptions/validation-error";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";
import UserModel from "../model/userModel";
import DBError from "../exceptions/db-error";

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
      const { search, sort, pageSize, pageNumber } = req.query;

      const projects = await ProjectModel.getArchived(
        String(search),
        String(sort),
        Number(pageSize),
        Number(pageNumber)
      );

      const totalArchived = await ProjectModel.countTotalAmountArchived(
        String(search)
      );
      const totalPages = Math.ceil(totalArchived / Number(pageSize));

      res.status(200).json({ projects, totalPages });
    } catch (e) {
      next(e);
    }
  }

  static async createProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectData = req.body as Project;

      // Converts JS Date(dd/mm/yyyy) to yyyy-mm-dd
      const convertDateToSQLFormat = (date: string) => {
        const parts = new Date(date).toLocaleDateString("en-GB").split("/");
        return parts.reverse().join("-");
      };

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      await ProjectModel.create({
        ...projectData,
        startDate: convertDateToSQLFormat(projectData.startDate),
        endDate: convertDateToSQLFormat(projectData.endDate),
        owner: userId.toString(),
      });

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
