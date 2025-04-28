import { NextFunction, Request, Response } from "express";
import ProjectModel, {
  Project,
  ProjectStatusDB,
  SimpleEntity,
} from "../model/projectModel";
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
  static async #getUserId(req: AuthRequest) {
    const user = req.user as SafeUser;

    const userId = (await UserModel.getByEmail(user?.email))[0].id;
    if (!userId) throw DBError.NotFound();

    return userId;
  }

  static async #getIds(req: AuthRequest) {
    const projectId = Number(req.params.id);
    const userId = await ProjectController.#getUserId(req);

    return { projectId, userId };
  }

  static async #checkUserOwner(projectId: number, userId: number) {
    const project = await ProjectModel.getOne(projectId);

    if (
      project.status === "preparation" &&
      project.owner_fk !== String(userId)
    ) {
      throw PermissionsError.ContentPermissions();
    }

    return project;
  }

  static async getAllCurrentProjects(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const userId = await ProjectController.#getUserId(req);
      const { search } = req.query;

      const projects = await ProjectModel.getAllCurrent(String(search), userId);

      // Converting DB status format to the frontend format
      const transformStatus = (
        currentStatus: ProjectStatusDB,
        startDate: Date
      ) => {
        switch (currentStatus) {
          case "peer review":
            if (Date.now() <= startDate.getTime()) {
              return "upcoming";
            } else {
              return currentStatus;
            }
            break;
          default:
            return currentStatus;
        }
      };

      const reformedProjects = projects.map((p) => ({
        ...p,
        status: transformStatus(p.status, p.start_date),
      }));

      console.log("PROJECTS:\n\n");
      console.log(projects);
      console.log("REFORMED PROJECTS:\n\n");
      console.log(reformedProjects);

      res.status(200).json({ projects: reformedProjects });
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
      const { projectId, userId } = await ProjectController.#getIds(req);
      const pageParams = new PageDTO(req.query);
      await ProjectController.#checkUserOwner(projectId, userId);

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
      const { projectId, userId } = await ProjectController.#getIds(req);
      const userIdsToDelete = req.body.userIds as string[];
      await ProjectController.#checkUserOwner(projectId, userId);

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
      const { projectId, userId } = await ProjectController.#getIds(req);
      const search = req.query.search as string;
      await ProjectController.#checkUserOwner(projectId, userId);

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
      const { projectId, userId } = await ProjectController.#getIds(req);
      const entities = req.body.entities as SimpleEntity[];

      await ProjectController.#checkUserOwner(projectId, userId);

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
      const { projectId, userId } = await ProjectController.#getIds(req);
      const newData = req.body.data as { userId: string; weight: string };

      await ProjectController.#checkUserOwner(projectId, userId);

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
      const { projectId, userId } = await ProjectController.#getIds(req);
      const project = await ProjectController.#checkUserOwner(
        projectId,
        userId
      );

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
      const { projectId, userId } = await ProjectController.#getIds(req);
      await ProjectController.#checkUserOwner(projectId, userId);

      await ProjectModel.publishProject(projectId);

      res.send("OK");
    } catch (e) {
      next(e);
    }
  }
}
