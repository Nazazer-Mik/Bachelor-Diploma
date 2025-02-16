import { Router } from "express";
import AuthenticationController from "../controller/authenticationController";

const router = Router();

router.post("/login", AuthenticationController.loginUser);
router.get("/logout", AuthenticationController.logoutUser);
router.post("/registration", AuthenticationController.registerUser);
router.get("/activate/:link", AuthenticationController.activateUser);
router.get("/refresh", AuthenticationController.refreshToken);

export default router;
