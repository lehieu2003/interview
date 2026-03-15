"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProductsController = listProductsController;
const product_service_1 = require("./product.service");
async function listProductsController(_req, res) {
    const result = await (0, product_service_1.listProductsService)(res.locals.validated.query);
    res.json(result);
}
