import { Router } from "express";
import ProjectController from "../controller/projectController";

const router = Router();

router.get("/", ProjectController.getAllProjects);

export default router;
