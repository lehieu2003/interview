"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const compression_1 = __importDefault(require("compression"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const env_1 = require("./config/env");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const openapi_1 = require("./docs/openapi");
const error_handler_1 = require("./middlewares/error-handler");
const request_logger_1 = require("./middlewares/request-logger");
const order_route_1 = require("./modules/orders/order.route");
const product_route_1 = require("./modules/products/product.route");
const user_route_1 = require("./modules/users/user.route");
function createApp() {
    const app = (0, express_1.default)();
    const corsOptions = {
        origin(origin, callback) {
            // Allow requests from same-origin tools (curl/postman/supertest) with no Origin header.
            if (!origin) {
                return callback(null, true);
            }
            if (env_1.env.allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("CORS origin is not allowed"));
        }
    };
    app.use((0, helmet_1.default)());
    app.use((0, cors_1.default)(corsOptions));
    app.use((0, compression_1.default)());
    app.use(request_logger_1.requestLogger);
    app.use(express_1.default.json());
    app.get("/health", (_req, res) => {
        res.json({ ok: true, service: "sql-api-interview-playground" });
    });
    app.get("/openapi.json", (_req, res) => {
        res.json(openapi_1.openApiDocument);
    });
    app.use("/docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(openapi_1.openApiDocument));
    app.use("/users", user_route_1.userRouter);
    app.use("/products", product_route_1.productRouter);
    app.use("/orders", order_route_1.orderRouter);
    app.use(error_handler_1.errorHandler);
    return app;
}
