"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLeadSchema = exports.createLeadSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidLeadName: {
        en: "Lead name is required",
        ar: "اسم العميل المحتمل مطلوب",
    },
    invalidClientName: {
        en: "Client name is required",
        ar: "اسم العميل مطلوب",
    },
    invalidClientPhone: {
        en: "Client phone is required and must be valid",
        ar: "رقم هاتف العميل مطلوب ويجب أن يكون صالحاً",
    },
    invalidClientEmail: {
        en: "Valid email address is required",
        ar: "عنوان بريد إلكتروني صالح مطلوب",
    },
    invalidLeadSourceId: {
        en: "Lead source is required",
        ar: "مصدر العميل المحتمل مطلوب",
    },
    invalidPriority: {
        en: "Invalid priority value",
        ar: "قيمة الأولوية غير صالحة",
    },
    invalidStatus: {
        en: "Invalid status value",
        ar: "قيمة الحالة غير صالحة",
    },
    invalidAge: {
        en: "Age must be a positive number",
        ar: "يجب أن يكون العمر رقمًا موجبًا",
    },
    invalidNumberOfStudents: {
        en: "Number of students must be a positive number",
        ar: "يجب أن يكون عدد الطلاب رقمًا موجبًا",
    },
    invalidDate: {
        en: "Invalid date format",
        ar: "تنسيق التاريخ غير صالح",
    },
});
const createLeadSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        leadName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidLeadName, lang),
        }),
        clientName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidClientName, lang),
        }),
        clientPhone: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidClientPhone, lang),
        }),
        clientEmail: zod_1.z.string().email({
            message: getLocalizedMessage(messages.invalidClientEmail, lang),
        }),
        leadSourceId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidLeadSourceId, lang),
        }),
        priority: zod_1.z.nativeEnum(client_1.LeadPriority, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidPriority, lang),
            }),
        }),
        status: zod_1.z
            .nativeEnum(client_1.LeadStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        // New fields
        interest: zod_1.z.string().optional(),
        age: zod_1.z
            .number()
            .int()
            .positive({
            message: getLocalizedMessage(messages.invalidAge, lang),
        })
            .optional(),
        numberOfStudents: zod_1.z
            .number()
            .int()
            .positive({
            message: getLocalizedMessage(messages.invalidNumberOfStudents, lang),
        })
            .optional(),
        followupReminder: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidDate, lang),
            }),
        })
            .optional(),
        isConverted: zod_1.z.boolean().optional(),
    });
};
exports.createLeadSchema = createLeadSchema;
const updateLeadSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        leadName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidLeadName, lang),
        })
            .optional(),
        clientName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidClientName, lang),
        })
            .optional(),
        clientPhone: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidClientPhone, lang),
        })
            .optional(),
        clientEmail: zod_1.z
            .string()
            .email({
            message: getLocalizedMessage(messages.invalidClientEmail, lang),
        })
            .optional(),
        leadSourceId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidLeadSourceId, lang),
        })
            .optional(),
        priority: zod_1.z
            .nativeEnum(client_1.LeadPriority, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidPriority, lang),
            }),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.LeadStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        // New fields
        interest: zod_1.z.string().optional(),
        age: zod_1.z
            .number()
            .int()
            .positive({
            message: getLocalizedMessage(messages.invalidAge, lang),
        })
            .optional(),
        numberOfStudents: zod_1.z
            .number()
            .int()
            .positive({
            message: getLocalizedMessage(messages.invalidNumberOfStudents, lang),
        })
            .optional(),
        followupReminder: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidDate, lang),
            }),
        })
            .optional()
            .nullable(),
        isConverted: zod_1.z.boolean().optional(),
    });
};
exports.updateLeadSchema = updateLeadSchema;
//# sourceMappingURL=leads.validation.js.map