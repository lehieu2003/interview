import type { Request, Response } from "express";
import { createUserService } from "./user.service";

export async function createUserController(_req: Request, res: Response) {
  const user = await createUserService(res.locals.validated.body);
  res.status(201).json({ data: user });
}
