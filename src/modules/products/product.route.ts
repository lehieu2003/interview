import { Router } from "express";
import { asyncHandler } from "../../middlewares/async-handler";
import { validate } from "../../middlewares/validate";
import { listProductsController } from "./product.controller";
import { listProductsSchema } from "./product.schema";

const productRouter = Router();

productRouter.get("/", validate(listProductsSchema), asyncHandler(listProductsController));

export { productRouter };
