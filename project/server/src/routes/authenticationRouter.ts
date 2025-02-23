import { Router } from "express";
import AuthenticationController from "../controller/authenticationController";
import AuthMiddleware from "../middlewares/auth-middleware";

const router = Router();

router.post("/login", AuthenticationController.loginUser);
router.get("/logout", AuthMiddleware, AuthenticationController.logoutUser);
router.post("/registration", AuthenticationController.registerUser);
router.get("/activate/:link", AuthenticationController.activateUser);
router.get("/refresh", AuthenticationController.refreshToken);
router.post(
  "/change/password",
  AuthMiddleware,
  AuthenticationController.changePassword
);

export default router;
