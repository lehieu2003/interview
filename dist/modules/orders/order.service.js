"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkoutService = checkoutService;
exports.getOrderDetailService = getOrderDetailService;
const transaction_1 = require("../../db/transaction");
const errors_1 = require("../../types/errors");
const order_repository_1 = require("./order.repository");
async function checkoutService(payload) {
    return (0, transaction_1.withTransaction)(async (client) => {
        const productIds = payload.items.map((item) => item.productId);
        const products = await (0, order_repository_1.lockProducts)(client, productIds);
        if (products.length !== new Set(productIds).size) {
            throw new errors_1.AppError("One or more products do not exist", 404);
        }
        const productMap = new Map(products.map((p) => [p.id, p]));
        let totalAmount = 0;
        for (const item of payload.items) {
            const product = productMap.get(item.productId);
            if (!product) {
                throw new errors_1.AppError(`Product ${item.productId} not found`, 404);
            }
            if (product.stock < item.quantity) {
                throw new errors_1.AppError(`Insufficient stock for product ${product.id}`, 409);
            }
            totalAmount += Number(product.price) * item.quantity;
        }
        const orderId = await (0, order_repository_1.insertOrder)(client, payload.userId, totalAmount);
        for (const item of payload.items) {
            const product = productMap.get(item.productId);
            await (0, order_repository_1.decreaseStock)(client, item);
            await (0, order_repository_1.insertOrderItem)(client, orderId, item.productId, item.quantity, Number(product.price));
        }
        await (0, order_repository_1.insertPayment)(client, orderId, totalAmount);
        return { orderId, totalAmount };
    });
}
async function getOrderDetailService(orderId) {
    const rows = await (0, order_repository_1.findOrderDetail)(orderId);
    if (rows.length === 0) {
        throw new errors_1.AppError("Order not found", 404);
    }
    const first = rows[0];
    return {
        id: first.order_id,
        status: first.status,
        totalAmount: Number(first.total_amount),
        createdAt: first.order_created_at,
        user: {
            id: first.user_id,
            email: first.user_email,
            fullName: first.user_full_name
        },
        items: rows.map((row) => ({
            orderItemId: row.order_item_id,
            productId: row.product_id,
            productName: row.product_name,
            quantity: row.quantity,
            unitPrice: Number(row.unit_price),
            lineTotal: Number(row.unit_price) * row.quantity
        }))
    };
}
