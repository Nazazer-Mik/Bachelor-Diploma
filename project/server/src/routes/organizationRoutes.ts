import { Router } from "express";
import OrganizationController from "../controller/organizationController";

const router = Router();

router.get("/", OrganizationController.getAll);
router.get("/:id", OrganizationController.getOne);

export default router;
