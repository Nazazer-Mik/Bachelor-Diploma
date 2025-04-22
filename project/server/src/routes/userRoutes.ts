import { Router } from "express";
import UserController from "../controller/userController";

const router = Router();

router.get("/", UserController.getAll);
router.get("/:id", UserController.getOne);
router.post("/:id/approve", UserController.approve);

export default router;
