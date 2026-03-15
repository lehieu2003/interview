import express from "express";
import swaggerUi from "swagger-ui-express";
import { openApiDocument } from "./docs/openapi";
import { errorHandler } from "./middlewares/error-handler";
import { orderRouter } from "./modules/orders/order.route";
import { productRouter } from "./modules/products/product.route";
import { userRouter } from "./modules/users/user.route";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "sql-api-interview-playground" });
  });

  app.get("/openapi.json", (_req, res) => {
    res.json(openApiDocument);
  });
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));

  app.use("/users", userRouter);
  app.use("/products", productRouter);
  app.use("/orders", orderRouter);

  app.use(errorHandler);
  return app;
}
