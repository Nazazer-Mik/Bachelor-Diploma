import { NextFunction, Request, Response } from "express";
import GroupModel from "../model/groupModel";
import ValidationError from "../exceptions/validation-error";
import { AuthFullUser, AuthRequest } from "../middlewares/auth-middleware";
import UserModel from "../model/userModel";
import { SafeUser } from "../dtos/userDTO";
import PrivilegesChecker from "../services/privileges-service";
import DBError from "../exceptions/db-error";
import GroupService from "../services/group-service";
import LogsModel from "../model/logModel";

export default class GroupController {
  static #getGroupId(req: AuthRequest) {
    const groupId = Number(req.params.id);

    if (!groupId) {
      throw ValidationError.InvalidReqParams();
    }

    return groupId;
  }

  static async #getUserId(user: SafeUser) {
    const userId = (await UserModel.getByEmail(user?.email))[0].id;
    if (!userId) throw DBError.NotFound();
    return userId;
  }

  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { search } = req.query;

      const groups = await GroupService.getAll(
        String(search),
        req.user?.organizationId as number
      );

      res.status(200).json({
        groups,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async createOne(req: AuthRequest, res: Response, next: NextFunction) {
    const { name, description } = req.body;
    const user = req.user as AuthFullUser;

    try {
      const userId = await GroupController.#getUserId(user);

      if (!name || !description) {
        throw ValidationError.InvalidReqParams();
      }

      await GroupService.createOne(
        name,
        description,
        userId,
        user.organizationId
      );

      await LogsModel.createLog(userId, `User ### created new group: ${name}.`);

      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLogAnonymous(
        `User ${user.email} failed at creating new group: ${name}.`
      );
      next(e);
    }
  }

  static async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const groupId = GroupController.#getGroupId(req);
      const page = Number(req.query.page);
      const search = String(req.query.search);

      const groupData = await GroupService.getOne(groupId, page, search);

      res.status(200).json(groupData);
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async getNotMembers(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const groupId = GroupController.#getGroupId(req);
      const search = req.query.search || "";
      const organizationId = req.user?.organizationId as number;

      const users = await GroupService.getNotMembers(
        groupId,
        String(search),
        organizationId
      );

      res.status(200).json({
        users,
      });
    } catch (e) {
      console.log(e);
      next(e);
    }
  }

  static async addMembers(req: AuthRequest, res: Response, next: NextFunction) {
    const user = req.user as SafeUser;

    try {
      const groupId = GroupController.#getGroupId(req);
      const userId = await GroupController.#getUserId(user);
      const usersToAdd = req.body.users as string[];
      const privileges = Boolean(req.body.privileges);

      // In case user by mistake deleted themselves from the group,
      // they need to be able to access it again.
      const membersNumber = await GroupModel.getMembersNumber(groupId);
      if (membersNumber != 0) {
        await PrivilegesChecker.checkGroupPrivileges(groupId, userId);
      }

      // In case no users are chosen to add
      if (usersToAdd.length < 1) res.send("OK");

      await GroupService.addMembers(groupId, usersToAdd, privileges);

      await LogsModel.createLog(
        userId,
        `User ### added ${membersNumber} new members to the group with ID ${groupId}.`
      );

      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLogAnonymous(
        `User ${user.email} failed at adding new member to the group.`
      );
      next(e);
    }
  }

  static async deleteMembers(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    const user = req.user as SafeUser;

    try {
      const groupId = GroupController.#getGroupId(req);
      const userId = await GroupController.#getUserId(user);

      await PrivilegesChecker.checkGroupPrivileges(groupId, userId);

      // Case when no users were selected
      const userIdsToDelete = req.body.userIds;
      if (userIdsToDelete.length < 1) res.send("OK");

      await GroupService.deleteMembers(groupId, userIdsToDelete);

      await LogsModel.createLog(
        userId,
        `User ### removed ${userIdsToDelete.length} members from the group with ID ${groupId}.`
      );

      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLogAnonymous(
        `User ${user.email} failed at removing members from group.`
      );
      next(e);
    }
  }

  static async updateOne(req: AuthRequest, res: Response, next: NextFunction) {
    const user = req.user as SafeUser;
    const updateField = req.body.type;
    const updateValue = req.body[updateField];

    try {
      const groupId = GroupController.#getGroupId(req);
      const userId = await GroupController.#getUserId(user);

      await PrivilegesChecker.checkGroupPrivileges(groupId, userId);

      await GroupService.updateOne(groupId, updateField, updateValue);

      await LogsModel.createLog(
        userId,
        `User ### updated field ${updateField} of the group with ID ${groupId}.`
      );

      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLogAnonymous(
        `User ${user.email} failed at updating field ${updateField} of the group.`
      );
      next(e);
    }
  }

  static async deleteOne(req: AuthRequest, res: Response, next: NextFunction) {
    const user = req.user as SafeUser;

    try {
      const groupId = GroupController.#getGroupId(req);
      const userId = await GroupController.#getUserId(user);

      await GroupService.deleteOne(groupId, userId);

      await LogsModel.createLog(
        userId,
        `User ### removed group with ID ${groupId}.`
      );

      res.send("OK");
    } catch (e) {
      console.log(e);
      await LogsModel.createLogAnonymous(
        `User ${user.email} failed at removing the group.`
      );
      next(e);
    }
  }
}
