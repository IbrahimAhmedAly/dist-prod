"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authCatchAsync = exports.catchAsync = void 0;
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
/**
 * Wraps a controller method with error handling
 * @param fn Controller method to wrap
 * @param defaultErrorMessage Default error message to use if not an ApplicationError
 * @returns Wrapped controller method with error handling
 */
const catchAsync = (fn, defaultErrorMessage = "An error occurred") => {
    return async (req, res) => {
        try {
            await fn(req, res);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, defaultErrorMessage, 500, undefined, error);
            }
        }
    };
};
exports.catchAsync = catchAsync;
/**
 * Wraps a controller method with authentication check and error handling
 * @param fn Controller method to wrap
 * @param defaultErrorMessage Default error message to use if not an ApplicationError
 * @returns Wrapped controller method with authentication check and error handling
 */
const authCatchAsync = (fn, defaultErrorMessage = "An error occurred") => {
    return async (req, res) => {
        var _a;
        console.log("req.user", req.user);
        if (!((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId)) {
            error_interceptor_1.ErrorInterceptor.send(res, "User not authenticated", 401);
            return;
        }
        try {
            // Cast req to authenticated type
            await fn(req, res);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, defaultErrorMessage, 500, undefined, error);
            }
        }
    };
};
exports.authCatchAsync = authCatchAsync;
//# sourceMappingURL=controller-wrappers.js.map