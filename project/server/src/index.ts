import "dotenv/config";
import express, { Express, Request, Response } from "express";

import projectRoutes from "./routes/projectRoutes";

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/projects", projectRoutes);

app.listen(port, async () => {
  console.log(`TakeAVote listening on port ${port}`);
});
