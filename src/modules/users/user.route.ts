import { Router } from "express";
import { asyncHandler } from "../../middlewares/async-handler";
import { validate } from "../../middlewares/validate";
import { createUserController } from "./user.controller";
import { createUserSchema } from "./user.schema";

const userRouter = Router();

userRouter.post("/", validate(createUserSchema), asyncHandler(createUserController));

export { userRouter };
