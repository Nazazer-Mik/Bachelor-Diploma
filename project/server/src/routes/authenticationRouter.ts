import { Router } from "express";
import AuthenticationController from "../controller/authenticationController";

const router = Router();

router.post("/login", AuthenticationController.loginUser);
router.get("/logout", AuthenticationController.logoutUser);
router.post("/registration", AuthenticationController.registerUser);

export default router;
