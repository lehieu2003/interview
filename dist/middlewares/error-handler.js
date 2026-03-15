"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const zod_1 = require("zod");
const errors_1 = require("../types/errors");
function errorHandler(err, req, res, _next) {
    if (err instanceof errors_1.AppError) {
        return res.status(err.statusCode).json({ message: err.message });
    }
    if (err instanceof zod_1.ZodError) {
        return res.status(422).json({ message: err.issues[0]?.message ?? "Invalid input" });
    }
    console.error("Unhandled error", {
        method: req.method,
        path: req.path,
        error: err instanceof Error ? err.message : String(err)
    });
    return res.status(500).json({ message: "Internal server error" });
}
