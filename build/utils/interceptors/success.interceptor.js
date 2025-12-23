"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuccessInterceptor = void 0;
const base_interceptor_1 = require("./base.interceptor");
class SuccessInterceptor extends base_interceptor_1.BaseInterceptor {
    static send(res, data, message, statusCode = 200) {
        const lang = res.locals.lang || "en";
        const localizedMessage = message && typeof message !== "string"
            ? message[lang] || message.en
            : message;
        const response = this.createResponse(true, res, {
            data,
            message: localizedMessage,
        });
        return res.status(statusCode).json(response);
    }
}
exports.SuccessInterceptor = SuccessInterceptor;
//# sourceMappingURL=success.interceptor.js.map