"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginationInterceptor = void 0;
const base_interceptor_1 = require("./base.interceptor");
class PaginationInterceptor extends base_interceptor_1.BaseInterceptor {
    static send(res, data, paginationParams, message, statusCode = 200) {
        const lang = res.locals.lang || "en";
        const localizedMessage = message && typeof message !== "string"
            ? message[lang] || message.en
            : message;
        // Add the missing properties if they're not already there
        const paginationWithNextPrev = Object.assign(Object.assign({}, paginationParams), { hasNextPage: paginationParams.page < paginationParams.totalPages, hasPreviousPage: paginationParams.page > 1 });
        const response = this.createResponse(true, res, {
            data,
            message: localizedMessage,
            pagination: paginationWithNextPrev, // Use the enhanced pagination object
        });
        return res.status(statusCode).json(response);
    }
    static calculatePagination(totalItems, page, limit) {
        return {
            page,
            limit,
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
        };
    }
}
exports.PaginationInterceptor = PaginationInterceptor;
//# sourceMappingURL=pagination.interceptor.js.map