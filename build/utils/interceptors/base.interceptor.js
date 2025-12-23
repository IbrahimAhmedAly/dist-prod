"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseInterceptor = void 0;
class BaseInterceptor {
    static createResponse(success, res, options) {
        return Object.assign({ success, timestamp: new Date().toISOString(), requestId: res.locals.requestId, message: options.message }, options);
    }
}
exports.BaseInterceptor = BaseInterceptor;
//# sourceMappingURL=base.interceptor.js.map