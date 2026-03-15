import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import swaggerUi from "swagger-ui-express";
import { openApiDocument } from "./docs/openapi";
import { errorHandler } from "./middlewares/error-handler";
import { requestLogger } from "./middlewares/request-logger";
import { orderRouter } from "./modules/orders/order.route";
import { productRouter } from "./modules/products/product.route";
import { userRouter } from "./modules/users/user.route";

export function createApp() {
  const app = express();

  const corsOptions: cors.CorsOptions = {
    origin(origin, callback) {
      // Allow requests from same-origin tools (curl/postman/supertest) with no Origin header.
      if (!origin) {
        return callback(null, true);
      }

      if (env.allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS origin is not allowed"));
    }
  };

  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(compression());
  app.use(requestLogger);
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
