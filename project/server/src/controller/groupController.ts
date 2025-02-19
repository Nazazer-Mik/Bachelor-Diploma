import { NextFunction, Request, Response } from "express";
import GroupModel from "../model/groupModel";

export default class GroupController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { search } = req.query;

      const groups = await GroupModel.getAll(String(search));

      res.status(200).json({
        groups,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
