"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
const errors_1 = require("../types/errors");
function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query
        });
        if (!result.success) {
            const issue = result.error.issues[0];
            return next(new errors_1.AppError(`Validation error: ${issue.message}`, 422));
        }
        res.locals.validated = result.data;
        return next();
    };
}
