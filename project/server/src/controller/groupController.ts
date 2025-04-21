import { NextFunction, Request, Response } from "express";
import GroupModel, { Group } from "../model/groupModel";
import ValidationError from "../exceptions/validation-error";
import { AuthRequest } from "../middlewares/auth-middleware";
import UserController from "./userController";
import UserModel from "../model/userModel";
import { SafeUser } from "../dtos/userDTO";
import PrivilegesChecker from "../services/privileges-service";
import DBError from "../exceptions/db-error";
import CredentialsValidatorService from "../services/validation-service";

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

  static async createOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name, description } = req.body;
      const user = req.user as SafeUser;

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      if (!name || !description) {
        throw ValidationError.InvalidReqParams();
      }

      const id = await GroupModel.createGroup(name, description);
      await GroupModel.addMember(id, userId, true);

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async getOne(req: Request, res: Response, next: NextFunction) {
    const MEMBERS_PER_PAGE = 10;

    try {
      const groupId = Number(req.params.id);
      const page = Number(req.query.page);
      const search = String(req.query.search);

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const groupData = await GroupModel.getOne(groupId);
      const membersNumber = await GroupModel.getMembersNumber(groupId);
      const ownersNumber = await GroupModel.getOwnersNumber(groupId);
      const members = await GroupModel.getMembers(
        groupId,
        MEMBERS_PER_PAGE,
        page,
        search
      );
      const membersNumberWithSearch = await GroupModel.getMembersNumber(
        groupId,
        search
      );

      res.status(200).json({
        name: groupData.name,
        description: groupData.description,
        membersNumber,
        ownersNumber,
        lastModified: groupData.last_modified,
        members,
        totalPages: Math.ceil(membersNumberWithSearch / MEMBERS_PER_PAGE),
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

  static async addMembers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const groupId = Number(req.params.id);
      const user = req.user as SafeUser;

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      // In case user by mistake deleted themselves from the group,
      // they need to be able to access it again.
      const membersNumber = await GroupModel.getMembersNumber(groupId);
      if (membersNumber != 0) {
        await PrivilegesChecker.checkGroupPrivileges(groupId, userId);
      }

      const usersToAdd = req.body.users as string[];
      const privileges = Boolean(req.body.privileges);
      if (usersToAdd.length < 1) res.send("OK");

      for (const u of usersToAdd) {
        await GroupModel.addMember(groupId, Number(u), privileges);
      }
      await GroupModel.updateLastModified(groupId);

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async deleteMembers(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const groupId = Number(req.params.id);
      const user = req.user as SafeUser;

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      await PrivilegesChecker.checkGroupPrivileges(groupId, userId);

      const userIdsToDelete = req.body.userIds;
      if (userIdsToDelete.length < 1) res.send("OK");

      for (const u of userIdsToDelete) {
        await GroupModel.deleteMember(groupId, Number(u));
      }
      await GroupModel.updateLastModified(groupId);

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async updateOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const groupId = Number(req.params.id);
      const user = req.user as SafeUser;

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      await PrivilegesChecker.checkGroupPrivileges(groupId, userId);

      const updateField = req.body.type;
      const updateValue = req.body[updateField];

      CredentialsValidatorService.checkSimpleField(
        updateValue,
        "group " + updateField
      );
      await GroupModel.updateField(groupId, updateField, updateValue);
      await GroupModel.updateLastModified(groupId);

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async deleteOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const groupId = Number(req.params.id);
      const user = req.user as SafeUser;

      if (!groupId) {
        throw ValidationError.InvalidReqParams();
      }

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const membersNumber = await GroupModel.getMembersNumber(groupId);

      if (!membersNumber) {
        await PrivilegesChecker.checkGroupPrivileges(groupId, userId);
      }

      await GroupModel.deleteOne(groupId);

      res.send("OK");
    } catch (e) {
      console.log(e);
      next(e);
    }
  }
}
