import { Router } from "express";
import GroupController from "../controller/groupController";

const router = Router();

router.get("/", GroupController.getAll);
router.get("/:id", GroupController.getOne);

export default router;
