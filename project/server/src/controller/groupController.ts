import { NextFunction, Request, Response } from "express";
import GroupModel, { Group } from "../model/groupModel";
import ValidationError from "../exceptions/validation-error";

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

  static async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const groupId = Number(req.params.id);

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const groupData = await GroupModel.getOne(groupId);
      const membersNumber = await GroupModel.getMembersNumber(groupId);
      const ownersNumber = await GroupModel.getOwnersNumber(groupId);
      const members = await GroupModel.getMembers(groupId);

      res.status(200).json({
        name: groupData.name,
        description: groupData.description,
        membersNumber,
        ownersNumber,
        lastModified: groupData.last_modified,
        members,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async getNotMembers(req: Request, res: Response, next: NextFunction) {
    try {
      const groupId = Number(req.params.id);
      const search = req.query.search || "";

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const notGroupMembers = await GroupModel.getNotMembers(
        groupId,
        search as string
      );

      res.status(200).json({
        users: notGroupMembers,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
