"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.posListQuerySchema = exports.updatePOSBodySchema = exports.updatePOSParamsSchema = exports.createPOSSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
// Helper function to get localized validation messages
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// Create validation messages based on language
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.pos.validation.nameRequired, lang),
    invalidEmail: getLocalizedMessage(messages_1.messages.pos.validation.invalidEmail, lang),
    invalidPhoneNumber: getLocalizedMessage(messages_1.messages.pos.validation.invalidPhoneNumber, lang),
    invalidBranchId: getLocalizedMessage(messages_1.messages.pos.validation.invalidBranchId, lang),
    invalidEmployeeCount: getLocalizedMessage(messages_1.messages.pos.validation.invalidEmployeeCount, lang),
    invalidEmployeeId: getLocalizedMessage(messages_1.messages.pos.validation.invalidEmployeeId, lang),
    invalidUsername: getLocalizedMessage(messages_1.messages.pos.validation.invalidUsername, lang),
    invalidPassword: getLocalizedMessage(messages_1.messages.pos.validation.invalidPassword, lang),
    employeesRequired: getLocalizedMessage(messages_1.messages.pos.validation.employeesRequired, lang),
    invalidId: getLocalizedMessage(messages_1.messages.pos.validation.invalidId, lang),
    languageIdRequired: getLocalizedMessage({
        en: "Language ID is required",
        ar: "معرف اللغة مطلوب",
    }, lang),
    translationNameRequired: getLocalizedMessage({
        en: "Translation name is required",
        ar: "اسم الترجمة مطلوب",
    }, lang),
});
// Translation schema
const translationSchema = zod_1.z.object({
    languageId: zod_1.z.string().min(1, { message: "Language ID is required" }),
    name: zod_1.z.string().min(1, { message: "Translation name is required" }),
});
// Schema for creating a POS - now directly validates the body
const createPOSSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string().min(1, { message: messages.nameRequired }),
        email: zod_1.z.string().email({ message: messages.invalidEmail }),
        phoneNumber: zod_1.z.string().refine((val) => /^(\+?965)?[569]\d{7}$/.test(val), {
            message: messages.invalidPhoneNumber,
        }),
        branchId: zod_1.z.string().uuid({ message: messages.invalidBranchId }),
        imageUrl: zod_1.z.string().optional(),
        numberOfEmployees: zod_1.z
            .number()
            .int()
            .min(1, { message: messages.invalidEmployeeCount }),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(translationSchema).optional(),
        employees: zod_1.z
            .array(zod_1.z.object({
            employeeId: zod_1.z.string().uuid({ message: messages.invalidEmployeeId }),
            username: zod_1.z.string().min(3, { message: messages.invalidUsername }),
            password: zod_1.z.string().min(6, { message: messages.invalidPassword }),
        }))
            .min(1, { message: messages.employeesRequired }),
    });
};
exports.createPOSSchema = createPOSSchema;
// Schema for updating a POS - separate param and body validation
const updatePOSParamsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().uuid({ message: messages.invalidId }),
    });
};
exports.updatePOSParamsSchema = updatePOSParamsSchema;
const updatePOSBodySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string().min(1, { message: messages.nameRequired }).optional(),
        email: zod_1.z.string().email({ message: messages.invalidEmail }).optional(),
        phoneNumber: zod_1.z
            .string()
            .refine((val) => /^(\+?965)?[569]\d{7}$/.test(val), {
            message: messages.invalidPhoneNumber,
        })
            .optional(),
        branchId: zod_1.z.string().uuid({ message: messages.invalidBranchId }).optional(),
        imageUrl: zod_1.z.string().optional(),
        numberOfEmployees: zod_1.z
            .number()
            .int()
            .min(1, { message: messages.invalidEmployeeCount })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(translationSchema).optional(),
        employees: zod_1.z
            .array(zod_1.z.object({
            id: zod_1.z.string().uuid({ message: messages.invalidId }).optional(),
            employeeId: zod_1.z.string().uuid({ message: messages.invalidEmployeeId }),
            username: zod_1.z.string().min(3, { message: messages.invalidUsername }),
            password: zod_1.z.string().min(6, { message: messages.invalidPassword }),
        }))
            .optional(),
    });
};
exports.updatePOSBodySchema = updatePOSBodySchema;
// Schema for query parameters
const posListQuerySchema = (lang = "en") => {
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
exports.posListQuerySchema = posListQuerySchema;
//# sourceMappingURL=pos.validation.js.map