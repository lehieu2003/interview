"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginationQuerySchema = void 0;
exports.toLimitOffset = toLimitOffset;
const zod_1 = require("zod");
exports.paginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    pageSize: zod_1.z.coerce.number().int().positive().max(100).default(20)
});
function toLimitOffset(page, pageSize) {
    return {
        limit: pageSize,
        offset: (page - 1) * pageSize
    };
}
