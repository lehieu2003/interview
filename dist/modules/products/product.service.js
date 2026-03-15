"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProductsService = listProductsService;
const pagination_1 = require("../../utils/pagination");
const product_repository_1 = require("./product.repository");
async function listProductsService(input) {
    const { limit, offset } = (0, pagination_1.toLimitOffset)(input.page, input.pageSize);
    const result = await (0, product_repository_1.listProducts)({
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
