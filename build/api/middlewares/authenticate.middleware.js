"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const app_1 = require("@/config/app");
const authenticate = (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            error_interceptor_1.ErrorInterceptor.send(res, "Authorization token is required", 401);
            return;
        }
        // Extract the token
        const token = authHeader.split(" ")[1];
        if (!token) {
            error_interceptor_1.ErrorInterceptor.send(res, "Invalid authorization format", 401);
            return;
        }
        try {
            // Verify the token
            const decoded = jsonwebtoken_1.default.verify(token, app_1.config.jwt.secret);
            console.log("decoded", decoded);
            // Attach user info to request object
            req.user = {
                userId: decoded.userId,
                email: decoded.email,
            };
            // Continue to the protected route
            next();
        }
        catch (error) {
            if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
                error_interceptor_1.ErrorInterceptor.send(res, "Token has expired", 401);
            }
            else if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
                error_interceptor_1.ErrorInterceptor.send(res, "Invalid token", 401);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, "Authentication failed", 500);
            }
        }
    }
    catch (error) {
        error_interceptor_1.ErrorInterceptor.send(res, "Authentication failed", 500, undefined, error);
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=authenticate.middleware.js.map