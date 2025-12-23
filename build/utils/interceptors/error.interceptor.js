"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorInterceptor = void 0;
const base_interceptor_1 = require("./base.interceptor");
const app_1 = require("@/config/app");
const zod_1 = require("zod");
class ErrorInterceptor extends base_interceptor_1.BaseInterceptor {
    static send(res, message, statusCode = 500, errors, error) {
        const lang = res.locals.lang || "en";
        const localizedMessage = message && typeof message !== "string"
            ? message[lang] || message.en
            : message;
        const response = this.createResponse(false, res, Object.assign({ message: localizedMessage, errors }, (!(error instanceof zod_1.ZodError) &&
            app_1.config.env === "development" &&
            error && {
            debug: {
                name: error.name,
                details: error.message,
                stack: error.stack,
            },
        })));
        return res.status(statusCode).json(response);
    }
}
exports.ErrorInterceptor = ErrorInterceptor;
//# sourceMappingURL=error.interceptor.js.map