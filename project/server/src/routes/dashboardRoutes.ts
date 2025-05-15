import { Router } from "express";
import DashboardController from "../controller/dashboardController";

const router = Router();

router.get("/", DashboardController.getStatistics);

export default router;
