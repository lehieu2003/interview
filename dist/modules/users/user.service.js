"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserService = createUserService;
const user_repository_1 = require("./user.repository");
async function createUserService(payload) {
    return (0, user_repository_1.createUser)(payload.email.toLowerCase(), payload.fullName.trim());
}
