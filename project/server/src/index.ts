import "dotenv/config";
import express, { Express, Request, Response } from "express";
import ErrorMiddleware from "./middlewares/error-middleware";

import projectRoutes from "./routes/projectRoutes";

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(ErrorMiddleware);

app.use("/api/projects", projectRoutes);

app.listen(port, async () => {
  console.log(`TakeAVote listening on port ${port}`);
});
