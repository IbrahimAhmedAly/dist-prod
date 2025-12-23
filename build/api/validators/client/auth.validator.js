"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.verifyPasswordResetOtpSchema = exports.forgotPasswordSchema = exports.completeLoginSchema = exports.loginSchema = exports.signupSchema = exports.verifyOtpSchema = exports.generateOtpSchema = void 0;
const zod_1 = require("zod");
const authMessages_1 = require("@/utils/i18n/client/authMessages");
const user_type_enum_1 = require("@/domain/enums/user-type.enum");
const platform_enum_1 = require("@/domain/enums/platform.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    phoneNumber: getLocalizedMessage(authMessages_1.messages.auth.otp.validation.phoneNumber, lang),
    otp: getLocalizedMessage(authMessages_1.messages.auth.otp.validation.otp, lang),
    email: getLocalizedMessage(authMessages_1.messages.auth.validation.invalidEmail, lang),
    password: getLocalizedMessage(authMessages_1.messages.auth.validation.invalidPassword, lang),
    passwordMismatch: getLocalizedMessage(authMessages_1.messages.auth.validation.passwordMismatch, lang),
    userTypeRequired: getLocalizedMessage(authMessages_1.messages.auth.validation.userTypeRequired, lang),
    platformRequired: getLocalizedMessage(authMessages_1.messages.auth.validation.platformRequired, lang),
    invalidToken: getLocalizedMessage(authMessages_1.messages.auth.validation.invalidToken, lang),
});
/**
 * Schema for generating OTP
 */
exports.generateOtpSchema = zod_1.z.object({
    phoneNumber: zod_1.z
        .string({
        required_error: "Phone number is required",
    })
        .min(1, "Phone number is required")
        .regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format"),
});
/**
 * Schema for verifying OTP
 */
const verifyOtpSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        otp: zod_1.z
            .string()
            .length(4, { message: validationMessages.otp })
            .regex(/^\d{4}$/, { message: validationMessages.otp }),
        phoneNumber: zod_1.z
            .string()
            .min(1, "Phone number is required")
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: validationMessages.phoneNumber,
        }),
    });
};
exports.verifyOtpSchema = verifyOtpSchema;
/**
 * Schema for signup
 */
const signupSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    const schema = zod_1.z
        .object({
        phoneNumber: zod_1.z
            .string()
            .min(1, "Phone number is required")
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: validationMessages.phoneNumber,
        }),
        email: zod_1.z
            .string()
            .email({ message: validationMessages.email })
            .optional()
            .nullable(),
        password: zod_1.z
            .string()
            .min(8, { message: validationMessages.password })
            .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/, {
            message: validationMessages.password,
        }),
        confirmPassword: zod_1.z.string(),
        userType: zod_1.z.nativeEnum(user_type_enum_1.UserType, {
            errorMap: () => ({
                message: validationMessages.userTypeRequired,
            }),
        }),
        platform: zod_1.z.nativeEnum(platform_enum_1.PlatformType, {
            errorMap: () => ({
                message: validationMessages.platformRequired,
            }),
        }),
    })
        .refine((data) => data.password === data.confirmPassword, {
        message: validationMessages.passwordMismatch,
        path: ["confirmPassword"],
    });
    return schema;
};
exports.signupSchema = signupSchema;
/**
 * Login schema for validating phone number and password
 */
const loginSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        phoneNumber: zod_1.z
            .string()
            .min(1, "Phone number is required")
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: validationMessages.phoneNumber,
        }),
        password: zod_1.z.string().min(8, { message: validationMessages.password }),
    });
};
exports.loginSchema = loginSchema;
/**
 * Complete login schema for validating temporary token and OTP
 */
const completeLoginSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        temporaryToken: zod_1.z
            .string()
            .min(1, { message: validationMessages.invalidToken }),
        otp: zod_1.z
            .string()
            .length(4, { message: validationMessages.otp })
            .regex(/^\d{4}$/, { message: validationMessages.otp }),
    });
};
exports.completeLoginSchema = completeLoginSchema;
/**
 * Schema for requesting password reset (forgot password)
 */
const forgotPasswordSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        email: zod_1.z.string().email({ message: validationMessages.email }),
    });
};
exports.forgotPasswordSchema = forgotPasswordSchema;
/**
 * Schema for verifying password reset OTP
 */
const verifyPasswordResetOtpSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        temporaryToken: zod_1.z
            .string()
            .min(1, { message: validationMessages.invalidToken }),
        otp: zod_1.z
            .string()
            .length(4, { message: validationMessages.otp })
            .regex(/^\d{4}$/, { message: validationMessages.otp }),
    });
};
exports.verifyPasswordResetOtpSchema = verifyPasswordResetOtpSchema;
/**
 * Schema for setting new password
 */
const resetPasswordSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z
        .object({
        resetToken: zod_1.z
            .string()
            .min(1, { message: validationMessages.invalidToken }),
        password: zod_1.z
            .string()
            .min(8, { message: validationMessages.password })
            .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/, {
            message: validationMessages.password,
        }),
        confirmPassword: zod_1.z.string(),
    })
        .refine((data) => data.password === data.confirmPassword, {
        message: validationMessages.passwordMismatch,
        path: ["confirmPassword"],
    });
};
exports.resetPasswordSchema = resetPasswordSchema;
//# sourceMappingURL=auth.validator.js.map