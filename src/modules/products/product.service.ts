import { toLimitOffset } from "../../utils/pagination";
import { listProducts } from "./product.repository";

type ListProductsInput = {
  page: number;
  pageSize: number;
  keyword?: string;
  minPrice?: number;
  maxPrice?: number;
};

export async function listProductsService(input: ListProductsInput) {
  const { limit, offset } = toLimitOffset(input.page, input.pageSize);

  const result = await listProducts({
    keyword: input.keyword,
    minPrice: input.minPrice,
    maxPrice: input.maxPrice,
    limit,
    offset
  });

  return {
    data: result.rows,
    pagination: {
      page: input.page,
      pageSize: input.pageSize,
      total: result.total,
      totalPages: Math.ceil(result.total / input.pageSize)
    }
  };
}
