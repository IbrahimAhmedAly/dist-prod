"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const zod_1 = require("zod");
const errorHandler = (err, req, res, next) => {
    // Log all errors in development
    if (process.env.NODE_ENV === "development") {
        console.error("Error details:", {
            name: err.name,
            message: err.message,
            stack: err.stack,
        });
    }
    // Handle Zod validation errors
    if (err instanceof zod_1.ZodError) {
        res.status(400).json({
            success: false,
            statusCode: 400,
            message: err.errors[0].message,
            errors: err.errors.map((e) => ({
                field: e.path.join("."),
                message: e.message,
            })),
        });
        return;
    }
    // Handle your custom ApplicationError
    if (err instanceof ApplicationError_1.ApplicationError) {
        res.status(err.statusCode).json(err.toJSON());
        return;
    }
    // Handle unexpected errors
    res.status(500).json(Object.assign({ success: false, statusCode: 500, message: process.env.NODE_ENV === "production"
            ? "Internal server error"
            : err.message }, (process.env.NODE_ENV === "development" && {
        stack: err.stack,
    })));
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=error.middleware.js.map