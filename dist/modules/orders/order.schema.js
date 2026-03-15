"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderIdParamSchema = exports.checkoutSchema = void 0;
const zod_1 = require("zod");
exports.checkoutSchema = zod_1.z.object({
    body: zod_1.z.object({
        userId: zod_1.z.number().int().positive(),
        items: zod_1.z
            .array(zod_1.z.object({
            productId: zod_1.z.number().int().positive(),
            quantity: zod_1.z.number().int().positive()
        }))
            .min(1)
    }),
    params: zod_1.z.object({}).default({}),
    query: zod_1.z.object({}).default({})
});
exports.orderIdParamSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({
        id: zod_1.z.coerce.number().int().positive()
    }),
    query: zod_1.z.object({}).default({})
});
