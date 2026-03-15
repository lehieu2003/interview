import type { Request, Response } from "express";
import { checkoutService, getOrderDetailService } from "./order.service";

export async function checkoutController(_req: Request, res: Response) {
  const result = await checkoutService(res.locals.validated.body);
  res.status(201).json({ data: result });
}

export async function getOrderDetailController(_req: Request, res: Response) {
  const orderId = res.locals.validated.params.id as number;
  const order = await getOrderDetailService(orderId);
  res.json({ data: order });
}
