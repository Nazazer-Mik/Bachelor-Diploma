import { Router } from "express";
import ProjectController from "../controller/projectController";

const router = Router();

router.get("/", ProjectController.getAllProjects);
router.get("/archived", ProjectController.getArchivedProjects);
router.get("/:id", ProjectController.getProjectById);

export default router;
