import { z } from "zod";
import { paginationQuerySchema } from "../../utils/pagination";

export const listProductsSchema = z.object({
  body: z.object({}).default({}),
  params: z.object({}).default({}),
  query: paginationQuerySchema.extend({
    keyword: z.string().trim().optional(),
    minPrice: z.coerce.number().nonnegative().optional(),
    maxPrice: z.coerce.number().nonnegative().optional()
  })
});
