import type { NextFunction, Request, Response } from "express";
import type { AnyZodObject } from "zod";
import { AppError } from "../types/errors";

export function validate(schema: AnyZodObject) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!result.success) {
      const issue = result.error.issues[0];
      return next(new AppError(`Validation error: ${issue.message}`, 422));
    }

    res.locals.validated = result.data;
    return next();
  };
}
