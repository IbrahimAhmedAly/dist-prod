"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.effectiveUserListQuerySchema = exports.effectiveUserParamsSchema = exports.updatePOSEffectiveUserBodySchema = exports.createPOSEffectiveUserSchema = void 0;
// File: @/api/validators/pos/pos-effective-user.validation.ts
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
// Helper function to get localized validation messages
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// Create validation messages based on language
const createValidationMessages = (lang) => ({
    employeeIdRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.employeeIdRequired, lang),
    posIdRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.posIdRequired, lang),
    emailRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.emailRequired, lang),
    invalidEmail: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.invalidEmail, lang),
    phoneNumberRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.phoneNumberRequired, lang),
    invalidPhoneNumber: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.invalidPhoneNumber, lang),
    usernameRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.usernameRequired, lang),
    invalidUsername: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.invalidUsername, lang),
    passwordRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.passwordRequired, lang),
    invalidPassword: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.invalidPassword, lang),
    confirmPasswordRequired: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.confirmPasswordRequired, lang),
    passwordsDoNotMatch: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.passwordsDoNotMatch, lang),
    invalidId: getLocalizedMessage(messages_1.messages.posEffectiveUser.validation.invalidId, lang),
});
// Password validation schema
const passwordValidation = (messages) => zod_1.z
    .string()
    .min(8, { message: messages.invalidPassword })
    .refine((password) => /[A-Z]/.test(password) && // At least one uppercase letter
    /[a-z]/.test(password) && // At least one lowercase letter
    /[0-9]/.test(password) && // At least one digit
    /[^A-Za-z0-9]/.test(password), // At least one special character
{
    message: messages.invalidPassword,
});
// Schema for creating a POS effective user
const createPOSEffectiveUserSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        employeeId: zod_1.z.string().uuid({ message: messages.employeeIdRequired }),
        posId: zod_1.z.string().uuid({ message: messages.posIdRequired }),
        email: zod_1.z.string().email({ message: messages.invalidEmail }),
        phoneNumber: zod_1.z
            .string()
            .min(1, { message: messages.phoneNumberRequired })
            .refine((val) => /^(\+?965)?[569]\d{7}$/.test(val), {
            message: messages.invalidPhoneNumber,
        }),
        username: zod_1.z.string().min(3, { message: messages.invalidUsername }),
        password: passwordValidation(messages),
        confirmPassword: zod_1.z
            .string()
            .min(1, { message: messages.confirmPasswordRequired }),
        isActive: zod_1.z.boolean().optional(),
    })
        .refine((data) => data.password === data.confirmPassword, {
        message: messages.passwordsDoNotMatch,
        path: ["confirmPassword"],
    });
};
exports.createPOSEffectiveUserSchema = createPOSEffectiveUserSchema;
// Schema for updating a POS effective user
const updatePOSEffectiveUserBodySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        employeeId: zod_1.z
            .string()
            .uuid({ message: messages.employeeIdRequired })
            .optional(),
        posId: zod_1.z.string().uuid({ message: messages.posIdRequired }).optional(),
        email: zod_1.z.string().email({ message: messages.invalidEmail }).optional(),
        phoneNumber: zod_1.z
            .string()
            .refine((val) => /^(\+?965)?[569]\d{7}$/.test(val), {
            message: messages.invalidPhoneNumber,
        })
            .optional(),
        username: zod_1.z
            .string()
            .min(3, { message: messages.invalidUsername })
            .optional(),
        password: passwordValidation(messages).optional(),
        confirmPassword: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
    })
        .refine((data) => {
        // If password is provided, confirmPassword must match
        if (data.password && data.confirmPassword) {
            return data.password === data.confirmPassword;
        }
        // If password is provided, confirmPassword must also be provided
        if (data.password) {
            return false;
        }
        // If confirmPassword is provided, password must also be provided
        if (data.confirmPassword) {
            return false;
        }
        return true;
    }, {
        message: messages.passwordsDoNotMatch,
        path: ["confirmPassword"],
    });
};
exports.updatePOSEffectiveUserBodySchema = updatePOSEffectiveUserBodySchema;
// Schema for route params
const effectiveUserParamsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().uuid({ message: messages.invalidId }),
    });
};
exports.effectiveUserParamsSchema = effectiveUserParamsSchema;
// Schema for query parameters
const effectiveUserListQuerySchema = (lang = "en") => {
    return zod_1.z
        .object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 1)),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 10)),
        search: zod_1.z.string().optional(),
        isActive: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (val === "true")
                return true;
            if (val === "false")
                return false;
            return undefined;
        }),
    })
        .strict();
};
exports.effectiveUserListQuerySchema = effectiveUserListQuerySchema;
//# sourceMappingURL=pos-effective-user.validation.js.map