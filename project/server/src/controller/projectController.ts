import { Request, Response } from "express";
import ProjectModel from "../model/projectModel";

export default class ProjectController {
  static async getAllProjects(req: Request, res: Response) {
    try {
      const projects = await ProjectModel.getAll();
      res.status(200).json(projects);
    } catch (e) {
      console.log(e);
      res.status(500).json({ message: e });
    }
  }
}
