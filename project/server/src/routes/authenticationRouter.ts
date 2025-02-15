import { Router } from "express";
import AuthenticationController from "../controller/authenticationController";

const router = Router();

router.post("/registration", AuthenticationController.registerUser);

export default router;
