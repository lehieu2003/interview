"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProductsSchema = void 0;
const zod_1 = require("zod");
const pagination_1 = require("../../utils/pagination");
exports.listProductsSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({}).default({}),
    query: pagination_1.paginationQuerySchema.extend({
        keyword: zod_1.z.string().trim().optional(),
        minPrice: zod_1.z.coerce.number().nonnegative().optional(),
        maxPrice: zod_1.z.coerce.number().nonnegative().optional()
    })
});
