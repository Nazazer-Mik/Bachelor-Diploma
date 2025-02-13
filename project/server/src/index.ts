import "dotenv/config";
import express, { Express, Request, Response } from "express";
import { pool } from "./model/db";

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.listen(port, async () => {
  console.log(`Example app listening on port ${port}`);
});
