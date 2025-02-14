import { Request, Response } from "express";

export default class ProjectController {
  static async getAllProjects(req: Request, res: Response) {
    res.status(200).json({ message: "wtf" });
  }
}
