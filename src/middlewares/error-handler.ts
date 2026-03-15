import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../types/errors";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err instanceof ZodError) {
    return res.status(422).json({ message: err.issues[0]?.message ?? "Invalid input" });
  }

  console.error("Unhandled error", {
    method: req.method,
    path: req.path,
    error: err instanceof Error ? err.message : String(err)
  });

  return res.status(500).json({ message: "Internal server error" });
}
