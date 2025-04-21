import { Router } from "express";
import GroupController from "../controller/groupController";

const router = Router();

router.get("/", GroupController.getAll);
router.post("/", GroupController.createOne);
router.get("/:id", GroupController.getOne);
router.put("/:id", GroupController.updateOne);
router.delete("/:id", GroupController.deleteOne);
router.get("/:id/not-members", GroupController.getNotMembers);
router.post("/:id/members", GroupController.addMembers);
router.delete("/:id/members", GroupController.deleteMembers);

export default router;
