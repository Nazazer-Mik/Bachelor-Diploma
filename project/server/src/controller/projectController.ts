import { NextFunction, Request, Response } from "express";
import ProjectModel, { Project, SimpleEntity } from "../model/projectModel";
import ValidationError from "../exceptions/validation-error";
import { AuthRequest } from "../middlewares/auth-middleware";
import { SafeUser } from "../dtos/userDTO";
import UserModel from "../model/userModel";
import DBError from "../exceptions/db-error";
import PermissionsError from "../exceptions/permissions-error";
import PageDTO from "../dtos/pageDTO";
import GroupModel from "../model/groupModel";
import LogicError from "../exceptions/logic-error";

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

  static async getProjectById(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const id = Number(req.params.id);
      const user = req.user as SafeUser;

      if (!id) {
        throw ValidationError.InvalidReqParams();
      }

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(id);

      // Check if project is in preparation state and user is owner of it
      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      res.status(200).json({
        name: project.name,
        description: project.description,
        startDate: project.start_date,
        endDate: project.deadline_date,
      });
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

  static async getMembers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);
      const pageParams = new PageDTO(req.query);

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      const { members, total } = await ProjectModel.getMembers(
        projectId,
        pageParams.getPageProps()
      );

      res
        .status(200)
        .json({ members, totalPages: Math.ceil(total / pageParams.pageSize) });
    } catch (e) {
      next(e);
    }
  }

  static async deleteMembers(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);
      const userIdsToDelete = req.body.userIds as string[];

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      for (const id of userIdsToDelete) {
        await ProjectModel.deleteMember(String(projectId), id);
      }

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async getAvailableUsers(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);
      const search = req.query.search as string;

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      const groups = await GroupModel.getAllSimple(search);
      const users = await ProjectModel.getAvailableUsers(projectId, search);

      res
        .status(200)
        .json(
          [...users, ...groups].sort(
            (a: SimpleEntity, b: SimpleEntity) => Number(a.id) - Number(b.id)
          )
        );
    } catch (e) {
      next(e);
    }
  }

  static async addMembers(req: AuthRequest, res: Response, next: NextFunction) {
    const DEFAULT_WEIGHT = 100;

    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);
      const entities = req.body.entities as SimpleEntity[];

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      for (const entity of entities) {
        if (entity.id.includes("group")) {
          const groupId = entity.id.replace("group-", "");
          await ProjectModel.addGroup(
            projectId,
            Number(groupId),
            DEFAULT_WEIGHT
          );
        } else {
          await ProjectModel.addMember(
            projectId,
            Number(entity.id),
            DEFAULT_WEIGHT
          );
        }
      }

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async updateMember(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);
      const newData = req.body.data as { userId: string; weight: string };

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      await ProjectModel.updateMember(
        projectId,
        Number(newData.userId),
        Number(newData.weight)
      );

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async deleteProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      if (project.status !== "preparation") {
        const msg = "Project can only be deleted on preparation stage!";
        throw LogicError.ConflictAction(msg);
      }

      await ProjectModel.deleteProject(projectId);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }

  static async publishProject(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as SafeUser;
      const projectId = Number(req.params.id);

      const userId = (await UserModel.getByEmail(user?.email))[0].id;
      if (!userId) throw DBError.NotFound();

      const project = await ProjectModel.getOne(projectId);

      if (
        project.status === "preparation" &&
        project.owner_fk !== String(userId)
      ) {
        throw PermissionsError.ContentPermissions();
      }

      await ProjectModel.publishProject(projectId);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
