import { Router } from "express";
import ProjectController from "../controller/projectController";

const router = Router();

router.get("/", ProjectController.getAllCurrentProjects);
router.post("/", ProjectController.createProject);
router.get("/archived", ProjectController.getArchivedProjects);
router.get("/reporting", ProjectController.getProjectsForReports);
router.get("/reporting/generate", ProjectController.generateReports);
router.get("/:id", ProjectController.getProjectById);
router.delete("/:id", ProjectController.deleteProject);
router.post("/:id/publish", ProjectController.publishProject);
router.put("/:id/member", ProjectController.updateMember);
router.get("/:id/members", ProjectController.getMembers);
router.post("/:id/members", ProjectController.addMembers);
router.delete("/:id/members", ProjectController.deleteMembers);
router.get("/:id/available-users", ProjectController.getAvailableEntities);
router.get("/:id/users-weights", ProjectController.getUsersWeights);
router.put("/:id/users-weights", ProjectController.putUsersWeights);
router.post("/:id/submit-weights", ProjectController.submitUsersWeights);

router.get("/:id/options", ProjectController.getAllOptions);
router.post("/:id/options", ProjectController.createOption);
router.delete("/:id/options", ProjectController.deleteOption);

router.get("/:id/votes", ProjectController.getAllVotes);
router.put("/:id/votes", ProjectController.updateVote);
router.post("/:id/votes", ProjectController.submitVote);

router.put("/:id/cancel", ProjectController.cancelProject);

router.get("/:id/archived", ProjectController.getFinishedProject);

export default router;
