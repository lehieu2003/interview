"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const openapi_1 = require("./docs/openapi");
const error_handler_1 = require("./middlewares/error-handler");
const order_route_1 = require("./modules/orders/order.route");
const product_route_1 = require("./modules/products/product.route");
const user_route_1 = require("./modules/users/user.route");
function createApp() {
    const app = (0, express_1.default)();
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
