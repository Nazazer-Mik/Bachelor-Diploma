import { Router } from "express";
import OrganizationController from "../controller/organizationController";

const router = Router();

router.get("/", OrganizationController.getAllOrganzations);

export default router;
