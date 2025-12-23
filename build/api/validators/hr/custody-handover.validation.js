"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCustodyHandoverSchema = exports.createCustodyHandoverSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidCustodyId: {
        en: "Custody ID is required",
        ar: "معرف العهدة مطلوب",
    },
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    invalidHandoverDate: {
        en: "Handover date is required and must be a valid date",
        ar: "تاريخ التسليم مطلوب ويجب أن يكون تاريخ صالح",
    },
    invalidReason: {
        en: "Reason must be a valid string",
        ar: "السبب يجب أن يكون نص صالح",
    },
    reasonMaxLength: {
        en: "Reason must not exceed 500 characters",
        ar: "السبب يجب ألا يتجاوز 500 حرف",
    },
    invalidStatus: {
        en: "Invalid handover status",
        ar: "حالة التسليم غير صالحة",
    },
});
const createCustodyHandoverSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        custodyId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidCustodyId, lang),
        }),
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        handoverDate: zod_1.z
            .string()
            .or(zod_1.z.date())
            .refine((value) => {
            const date = new Date(value);
            return !isNaN(date.getTime());
        }, {
            message: getLocalizedMessage(messages.invalidHandoverDate, lang),
        }),
        reason: zod_1.z
            .string()
            .max(500, {
            message: getLocalizedMessage(messages.reasonMaxLength, lang),
        })
            .trim()
            .optional(),
    });
};
exports.createCustodyHandoverSchema = createCustodyHandoverSchema;
const updateCustodyHandoverSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        handoverDate: zod_1.z
            .string()
            .or(zod_1.z.date())
            .refine((value) => {
            const date = new Date(value);
            return !isNaN(date.getTime());
        }, {
            message: getLocalizedMessage(messages.invalidHandoverDate, lang),
        })
            .optional(),
        reason: zod_1.z
            .string()
            .max(500, {
            message: getLocalizedMessage(messages.reasonMaxLength, lang),
        })
            .trim()
            .optional(),
        status: zod_1.z
            .enum(["PENDING", "COMPLETED", "CANCELLED"])
            .refine((value) => ["PENDING", "COMPLETED", "CANCELLED"].includes(value), {
            message: getLocalizedMessage(messages.invalidStatus, lang),
        })
            .optional(),
    });
};
exports.updateCustodyHandoverSchema = updateCustodyHandoverSchema;
//# sourceMappingURL=custody-handover.validation.js.map