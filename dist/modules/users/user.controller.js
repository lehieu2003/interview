"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserController = createUserController;
const user_service_1 = require("./user.service");
async function createUserController(_req, res) {
    const user = await (0, user_service_1.createUserService)(res.locals.validated.body);
    res.status(201).json({ data: user });
}
