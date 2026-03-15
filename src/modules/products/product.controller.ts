import type { Request, Response } from "express";
import { listProductsService } from "./product.service";

export async function listProductsController(_req: Request, res: Response) {
  const result = await listProductsService(res.locals.validated.query as {
    page: number;
    pageSize: number;
    keyword?: string;
    minPrice?: number;
    maxPrice?: number;
  });

  res.json(result);
}
