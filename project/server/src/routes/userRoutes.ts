import { Router } from "express";
import UserController from "../controller/userController";

const router = Router();

router.get("/", UserController.getAll);
router.get("/:id", UserController.getOne);

export default router;
