"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkoutController = checkoutController;
exports.getOrderDetailController = getOrderDetailController;
const order_service_1 = require("./order.service");
async function checkoutController(_req, res) {
    const result = await (0, order_service_1.checkoutService)(res.locals.validated.body);
    res.status(201).json({ data: result });
}
async function getOrderDetailController(_req, res) {
    const orderId = res.locals.validated.params.id;
    const order = await (0, order_service_1.getOrderDetailService)(orderId);
    res.json({ data: order });
}
