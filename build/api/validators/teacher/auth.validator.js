"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.completeLoginSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
/**
 * Login validation schema
 */
exports.loginSchema = zod_1.z.object({
    email: zod_1.z
        .string()
        .email("Invalid email format")
        .min(1, "Email is required"),
    password: zod_1.z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[a-zA-Z0-9]/, "Password must be alphanumeric"),
});
/**
 * Complete login validation schema
 */
exports.completeLoginSchema = zod_1.z.object({
    temporaryToken: zod_1.z.string().min(1, "Temporary token is required"),
    otp: zod_1.z
        .string()
        .length(4, "OTP must be 4 digits")
        .regex(/^\d{4}$/, "OTP must be numeric"),
});
//# sourceMappingURL=auth.validator.js.map