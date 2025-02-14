import { NextFunction, Request, Response } from "express";
import APIError from "../exceptions/api-error";

function ErrorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof APIError) {
    res.status(err.status).json({ message: err.message, errors: err.errors });
  } else {
    console.log("Unexpected error! " + err);
    res.status(500).json({ message: "Unexpected server error raised." });
  }
}

export default ErrorMiddleware;
