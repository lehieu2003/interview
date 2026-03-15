import type { NextFunction, Request, Response } from "express";
import type { AsyncHandler } from "../types/http";

export function asyncHandler(handler: AsyncHandler) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch(next);
  };
}
