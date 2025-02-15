import { NextFunction, Request, Response } from "express";
import ValidationError from "../exceptions/validation-error";

function ErrorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err instanceof ValidationError) {
    res
      .status(err.status)
      .json({ message: err.message, fieldInfo: err.fieldInfo });
  } else {
    console.log("Unexpected error! " + err);
    res.status(500).json({ message: "Unexpected server error raised." });
  }
}

export default ErrorMiddleware;
