import { Router } from "express";
import { asyncHandler } from "../../middlewares/async-handler";
import { validate } from "../../middlewares/validate";
import { checkoutController, getOrderDetailController } from "./order.controller";
import { checkoutSchema, orderIdParamSchema } from "./order.schema";

const orderRouter = Router();

orderRouter.post("/checkout", validate(checkoutSchema), asyncHandler(checkoutController));
orderRouter.get("/:id", validate(orderIdParamSchema), asyncHandler(getOrderDetailController));

export { orderRouter };
