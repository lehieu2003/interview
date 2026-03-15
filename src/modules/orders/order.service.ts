import { withTransaction } from "../../db/transaction";
import { AppError } from "../../types/errors";
import {
  decreaseStock,
  findOrderDetail,
  insertOrder,
  insertOrderItem,
  insertPayment,
  lockProducts
} from "./order.repository";
import type { CheckoutInput } from "./order.schema";

export async function checkoutService(payload: CheckoutInput) {
  return withTransaction(async (client) => {
    const productIds = payload.items.map((item) => item.productId);
    const products = await lockProducts(client, productIds);

    if (products.length !== new Set(productIds).size) {
      throw new AppError("One or more products do not exist", 404);
    }

    const productMap = new Map(products.map((p) => [p.id, p]));
    let totalAmount = 0;

    for (const item of payload.items) {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new AppError(`Product ${item.productId} not found`, 404);
      }
      if (product.stock < item.quantity) {
        throw new AppError(`Insufficient stock for product ${product.id}`, 409);
      }
      totalAmount += Number(product.price) * item.quantity;
    }

    const orderId = await insertOrder(client, payload.userId, totalAmount);

    for (const item of payload.items) {
      const product = productMap.get(item.productId)!;
      await decreaseStock(client, item);
      await insertOrderItem(client, orderId, item.productId, item.quantity, Number(product.price));
    }

    await insertPayment(client, orderId, totalAmount);
    return { orderId, totalAmount };
  });
}

export async function getOrderDetailService(orderId: number) {
  const rows = await findOrderDetail(orderId);
  if (rows.length === 0) {
    throw new AppError("Order not found", 404);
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
