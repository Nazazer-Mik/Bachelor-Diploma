import { NextFunction, Request, Response } from "express";
import ValidationError from "../exceptions/validation-error";
import ApiError from "../exceptions/api-error";
import PermissionsError from "../exceptions/permissions-error";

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
  } else if (err instanceof ApiError) {
    res.status(err.status).json({ message: err.message });
  } else if (err instanceof PermissionsError) {
    res
      .status(err.status)
      .json({ message: "LowPermissions", description: err.message });
  } else {
    console.log("Unexpected error! " + err);
    res.status(500).json({ message: "Unexpected server error raised." });
  }
}

export default ErrorMiddleware;
