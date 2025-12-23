"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateInstallmentDueDateSchema = exports.updateLoanSchema = exports.createLoanSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidDate: {
        en: "Invalid date format. Please use YYYY-MM-DDTHH:MM:SS.sssZ format",
        ar: "تنسيق التاريخ غير صالح. يرجى استخدام تنسيق YYYY-MM-DDTHH:MM:SS.sssZ",
    },
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    invalidType: {
        en: "Invalid loan type",
        ar: "نوع القرض غير صالح",
    },
    invalidAmount: {
        en: "Amount must be greater than zero",
        ar: "يجب أن يكون المبلغ أكبر من صفر",
    },
    invalidInstallments: {
        en: "Total installments must be at least 1",
        ar: "يجب أن يكون عدد الأقساط على الأقل 1",
    },
});
const createLoanSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        type: zod_1.z.nativeEnum(client_1.LoanType, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidType, lang),
            }),
        }),
        amount: zod_1.z
            .number()
            .or(zod_1.z
            .string()
            .regex(/^\d+(\.\d+)?$/)
            .transform(Number))
            .refine((val) => val > 0, {
            message: getLocalizedMessage(messages.invalidAmount, lang),
        }),
        totalInstallments: zod_1.z
            .number()
            .int()
            .or(zod_1.z.string().regex(/^\d+$/).transform(Number))
            .refine((val) => val >= 1, {
            message: getLocalizedMessage(messages.invalidInstallments, lang),
        }),
        startDate: zod_1.z
            .string()
            .datetime({ message: getLocalizedMessage(messages.invalidDate, lang) })
            .or(zod_1.z.date())
            .optional()
            .transform((val) => (val ? new Date(val) : undefined)),
    });
};
exports.createLoanSchema = createLoanSchema;
const updateLoanSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        type: zod_1.z
            .nativeEnum(client_1.LoanType, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidType, lang),
            }),
        })
            .optional(),
        // Only include historyDate
        historyDate: zod_1.z.coerce.date().optional(),
    });
};
exports.updateLoanSchema = updateLoanSchema;
// Add this to your loans.validation.ts file
const updateInstallmentDueDateSchema = (lang = "en") => {
    return zod_1.z.object({
        dueDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage({
                    en: "Due date is required and must be a valid date",
                    ar: "تاريخ الاستحقاق مطلوب ويجب أن يكون تاريخًا صالحًا",
                }, lang),
            }),
        }),
    });
};
exports.updateInstallmentDueDateSchema = updateInstallmentDueDateSchema;
//# sourceMappingURL=loans.validation.js.map