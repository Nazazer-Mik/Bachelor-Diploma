import { Router } from "express";
import ProjectController from "../controller/projectController";

const router = Router();

router.get("/", ProjectController.getAllProjects);
router.post("/", ProjectController.createProject);
router.get("/archived", ProjectController.getArchivedProjects);
router.get("/:id", ProjectController.getProjectById);
router.get("/:id/members", ProjectController.getMembers);

export default router;
