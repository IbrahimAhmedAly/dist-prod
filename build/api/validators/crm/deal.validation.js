"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDealSchema = exports.createDealSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidDealName: {
        en: "Deal name is required",
        ar: "اسم الصفقة مطلوب",
    },
    invalidClientName: {
        en: "Client name is required",
        ar: "اسم العميل مطلوب",
    },
    invalidDealValue: {
        en: "Deal value must be greater than zero",
        ar: "يجب أن تكون قيمة الصفقة أكبر من صفر",
    },
    invalidExpectedCloseDate: {
        en: "Expected close date is required",
        ar: "تاريخ الإغلاق المتوقع مطلوب",
    },
    invalidCloseProbability: {
        en: "Close probability must be between 0 and 100",
        ar: "يجب أن تكون احتمالية الإغلاق بين 0 و 100",
    },
    invalidForecastValue: {
        en: "Forecast value must be between 0 and 100",
        ar: "يجب أن تكون القيمة المتوقعة بين 0 و 100",
    },
    invalidPriority: {
        en: "Invalid priority value",
        ar: "قيمة الأولوية غير صالحة",
    },
    invalidStatus: {
        en: "Invalid status value",
        ar: "قيمة الحالة غير صالحة",
    },
    invalidEmployeeId: {
        en: "Invalid employee ID",
        ar: "معرف الموظف غير صالح",
    },
});
const createDealSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        dealName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidDealName, lang),
        }),
        clientName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidClientName, lang),
        }),
        dealValue: zod_1.z
            .number()
            .or(zod_1.z
            .string()
            .regex(/^\d+(\.\d+)?$/)
            .transform(Number))
            .refine((val) => val > 0, {
            message: getLocalizedMessage(messages.invalidDealValue, lang),
        }),
        expectedCloseDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidExpectedCloseDate, lang),
            }),
        }),
        closeProbability: zod_1.z
            .number()
            .int()
            .or(zod_1.z.string().regex(/^\d+$/).transform(Number))
            .refine((val) => val >= 0 && val <= 100, {
            message: getLocalizedMessage(messages.invalidCloseProbability, lang),
        }),
        forecastValue: zod_1.z
            .number()
            .int()
            .or(zod_1.z.string().regex(/^\d+$/).transform(Number))
            .refine((val) => val >= 0 && val <= 100, {
            message: getLocalizedMessage(messages.invalidForecastValue, lang),
        }),
        priority: zod_1.z
            .nativeEnum(client_1.DealPriority, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidPriority, lang),
            }),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.DealStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        assignedEmployeeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional(),
    });
};
exports.createDealSchema = createDealSchema;
const updateDealSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        dealName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidDealName, lang),
        })
            .optional(),
        clientName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidClientName, lang),
        })
            .optional(),
        dealValue: zod_1.z
            .number()
            .or(zod_1.z
            .string()
            .regex(/^\d+(\.\d+)?$/)
            .transform(Number))
            .refine((val) => val > 0, {
            message: getLocalizedMessage(messages.invalidDealValue, lang),
        })
            .optional(),
        expectedCloseDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidExpectedCloseDate, lang),
            }),
        })
            .optional(),
        closeProbability: zod_1.z
            .number()
            .int()
            .or(zod_1.z.string().regex(/^\d+$/).transform(Number))
            .refine((val) => val >= 0 && val <= 100, {
            message: getLocalizedMessage(messages.invalidCloseProbability, lang),
        })
            .optional(),
        forecastValue: zod_1.z
            .number()
            .int()
            .or(zod_1.z.string().regex(/^\d+$/).transform(Number))
            .refine((val) => val >= 0 && val <= 100, {
            message: getLocalizedMessage(messages.invalidForecastValue, lang),
        })
            .optional(),
        priority: zod_1.z
            .nativeEnum(client_1.DealPriority, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidPriority, lang),
            }),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.DealStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        assignedEmployeeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional()
            .nullable(),
    });
};
exports.updateDealSchema = updateDealSchema;
//# sourceMappingURL=deal.validation.js.map