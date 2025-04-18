import { Router } from "express";
import GroupController from "../controller/groupController";

const router = Router();

router.get("/", GroupController.getAll);
router.get("/:id", GroupController.getOne);
router.get("/:id/not-members", GroupController.getNotMembers);

export default router;
