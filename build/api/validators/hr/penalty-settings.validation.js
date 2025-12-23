"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePenaltySettingsSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    maxDaysRequired: {
        en: "Maximum days is required",
        ar: "الحد الأقصى للأيام مطلوب",
    },
    maxDaysPositive: {
        en: "Maximum days must be a positive number",
        ar: "يجب أن يكون الحد الأقصى للأيام رقمًا موجبًا",
    },
    deductionTypeInvalid: {
        en: "Deduction type must be either MONEY or DAYS",
        ar: "يجب أن يكون نوع الخصم إما MONEY أو DAYS",
    },
    amountRequired: {
        en: "Amount is required",
        ar: "المبلغ مطلوب",
    },
    amountPositive: {
        en: "Amount must be a positive number",
        ar: "يجب أن يكون المبلغ رقمًا موجبًا",
    },
});
// Schema for a single penalty setting
const createPenaltySettingSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        maxDays: zod_1.z
            .number({
            required_error: getLocalizedMessage(messages.maxDaysRequired, lang),
        })
            .int()
            .positive({
            message: getLocalizedMessage(messages.maxDaysPositive, lang),
        }),
        deductionType: zod_1.z.enum([client_1.DeductionType.MONEY, client_1.DeductionType.DAYS], {
            errorMap: () => ({
                message: getLocalizedMessage(messages.deductionTypeInvalid, lang),
            }),
        }),
        amount: zod_1.z
            .number({
            required_error: getLocalizedMessage(messages.amountRequired, lang),
        })
            .positive({
            message: getLocalizedMessage(messages.amountPositive, lang),
        }),
    });
};
const updatePenaltySettingsSchema = (lang = "en") => {
    const penaltySettingSchema = createPenaltySettingSchema(lang);
    return zod_1.z.object({
        absence: penaltySettingSchema.optional(),
        sickLeave: penaltySettingSchema.optional(),
        attendance: penaltySettingSchema.optional(),
        longLeave: penaltySettingSchema.optional(),
    });
};
exports.updatePenaltySettingsSchema = updatePenaltySettingsSchema;
//# sourceMappingURL=penalty-settings.validation.js.map