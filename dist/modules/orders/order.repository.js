"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertOrder = insertOrder;
exports.lockProducts = lockProducts;
exports.decreaseStock = decreaseStock;
exports.insertOrderItem = insertOrderItem;
exports.insertPayment = insertPayment;
exports.findOrderDetail = findOrderDetail;
const pool_1 = require("../../db/pool");
async function insertOrder(client, userId, totalAmount) {
    const query = `
    INSERT INTO orders (user_id, total_amount, status)
    VALUES ($1, $2, 'PAID')
    RETURNING id
  `;
    const { rows } = await client.query(query, [userId, totalAmount]);
    return rows[0].id;
}
async function lockProducts(client, productIds) {
    const query = `
    SELECT id, name, price, stock
    FROM products
    WHERE id = ANY($1::int[])
    FOR UPDATE
  `;
    const { rows } = await client.query(query, [productIds]);
    return rows;
}
async function decreaseStock(client, item) {
    const query = `
    UPDATE products
    SET stock = stock - $1, updated_at = NOW()
    WHERE id = $2
  `;
    await client.query(query, [item.quantity, item.productId]);
}
async function insertOrderItem(client, orderId, productId, quantity, unitPrice) {
    const query = `
    INSERT INTO order_items (order_id, product_id, quantity, unit_price)
    VALUES ($1, $2, $3, $4)
  `;
    await client.query(query, [orderId, productId, quantity, unitPrice]);
}
async function insertPayment(client, orderId, amount) {
    const query = `
    INSERT INTO payments (order_id, amount, status)
    VALUES ($1, $2, 'SUCCESS')
  `;
    await client.query(query, [orderId, amount]);
}
async function findOrderDetail(orderId) {
    const query = `
    SELECT
      o.id AS order_id,
      o.status,
      o.total_amount,
      o.created_at AS order_created_at,
      u.id AS user_id,
      u.email AS user_email,
      u.full_name AS user_full_name,
      oi.id AS order_item_id,
      p.id AS product_id,
      p.name AS product_name,
      oi.quantity,
      oi.unit_price
    FROM orders o
    JOIN users u ON u.id = o.user_id
    JOIN order_items oi ON oi.order_id = o.id
    JOIN products p ON p.id = oi.product_id
    WHERE o.id = $1
    ORDER BY oi.id
  `;
    const { rows } = await pool_1.pool.query(query, [orderId]);
    return rows;
}
