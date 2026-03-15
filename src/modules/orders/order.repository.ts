import type { PoolClient } from "pg";
import { pool } from "../../db/pool";

type CheckoutItem = {
  productId: number;
  quantity: number;
};

type ProductRow = {
  id: number;
  name: string;
  price: string;
  stock: number;
};

export async function insertOrder(
  client: PoolClient,
  userId: number,
  totalAmount: number
): Promise<number> {
  const query = `
    INSERT INTO orders (user_id, total_amount, status)
    VALUES ($1, $2, 'PAID')
    RETURNING id
  `;
  const { rows } = await client.query<{ id: number }>(query, [userId, totalAmount]);
  return rows[0].id;
}

export async function lockProducts(
  client: PoolClient,
  productIds: number[]
): Promise<ProductRow[]> {
  const query = `
    SELECT id, name, price, stock
    FROM products
    WHERE id = ANY($1::int[])
    FOR UPDATE
  `;
  const { rows } = await client.query<ProductRow>(query, [productIds]);
  return rows;
}

export async function decreaseStock(
  client: PoolClient,
  item: CheckoutItem
): Promise<void> {
  const query = `
    UPDATE products
    SET stock = stock - $1, updated_at = NOW()
    WHERE id = $2
  `;
  await client.query(query, [item.quantity, item.productId]);
}

export async function insertOrderItem(
  client: PoolClient,
  orderId: number,
  productId: number,
  quantity: number,
  unitPrice: number
): Promise<void> {
  const query = `
    INSERT INTO order_items (order_id, product_id, quantity, unit_price)
    VALUES ($1, $2, $3, $4)
  `;
  await client.query(query, [orderId, productId, quantity, unitPrice]);
}

export async function insertPayment(
  client: PoolClient,
  orderId: number,
  amount: number
): Promise<void> {
  const query = `
    INSERT INTO payments (order_id, amount, status)
    VALUES ($1, $2, 'SUCCESS')
  `;
  await client.query(query, [orderId, amount]);
}

type OrderDetailRow = {
  order_id: number;
  status: "PAID" | "PENDING" | "FAILED";
  total_amount: string;
  order_created_at: string;
  user_id: number;
  user_email: string;
  user_full_name: string;
  order_item_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: string;
};

export async function findOrderDetail(orderId: number): Promise<OrderDetailRow[]> {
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
  const { rows } = await pool.query<OrderDetailRow>(query, [orderId]);
  return rows;
}
