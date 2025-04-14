import { NextFunction, Request, Response } from "express";
import GroupModel, { Group } from "../model/groupModel";

export default class GroupController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { search } = req.query;

      const groups = await GroupModel.getAll(String(search));

      type GroupWithMembers = Group & { membersNumber: number };
      const groupsConcise: GroupWithMembers[] = await Promise.all(
        groups.map(async (g) => {
          const membersNumber = await GroupModel.getMembersNumber(g.id);
          return { ...g, membersNumber };
        })
      );

      res.status(200).json({
        groups: groupsConcise,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
