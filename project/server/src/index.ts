import "dotenv/config";
import express, { Express, Request, Response } from "express";
import ErrorMiddleware from "./middlewares/error-middleware";
import cors from "cors";
import cookieParser from "cookie-parser";

import projectRoutes from "./routes/projectRoutes";
import organizationRoutes from "./routes/organizationRoutes";
import authenticationRoutes from "./routes/authenticationRouter";
import userRoutes from "./routes/userRoutes";
import groupRoutes from "./routes/groupRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";

import AuthMiddleware from "./middlewares/auth-middleware";
import SupportController from "./controller/supportController";
import ScheduleService from "./services/schedule-service";

export const CronJobs = ScheduleService.build();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_ADDRESS,
  })
);
app.use(cookieParser());
app.use(express.json());

app.use("/projects", AuthMiddleware, projectRoutes);
app.use("/organizations", organizationRoutes);
app.use("/users", AuthMiddleware, userRoutes);
app.use("/authentication", authenticationRoutes);
app.use("/groups", AuthMiddleware, groupRoutes);
app.use("/dashboard", AuthMiddleware, dashboardRoutes);
app.use("/support", AuthMiddleware, SupportController.sendSupportEmail);

app.use(ErrorMiddleware);

app.listen(port, () => {
  console.log(`TakeAVote listening on port ${port}`);
});

//
