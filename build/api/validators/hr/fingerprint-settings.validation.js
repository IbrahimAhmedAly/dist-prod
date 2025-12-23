"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateFingerprintSettingsSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    allowanceTimeMinutesInvalid: {
        en: "Allowance time must be a non-negative number",
        ar: "يجب أن يكون وقت السماح رقمًا غير سالب",
    },
    delayingTimeMinutesRequired: {
        en: "Delaying time in minutes is required",
        ar: "وقت التأخير بالدقائق مطلوب",
    },
    delayingTimeMinutesInvalid: {
        en: "Delaying time must be a positive number",
        ar: "يجب أن يكون وقت التأخير رقمًا إيجابيًا",
    },
    occurrenceRequired: {
        en: "Occurrence is required",
        ar: "التكرار مطلوب",
    },
    deductionPercentageRequired: {
        en: "Deduction percentage is required",
        ar: "نسبة الخصم مطلوبة",
    },
    deductionPercentageInvalid: {
        en: "Deduction percentage must be a positive number",
        ar: "يجب أن تكون نسبة الخصم رقمًا إيجابيًا",
    },
});
const deductionSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().optional(),
        delayingTimeMinutes: zod_1.z
            .number({
            required_error: getLocalizedMessage(messages.delayingTimeMinutesRequired, lang),
            invalid_type_error: getLocalizedMessage(messages.delayingTimeMinutesInvalid, lang),
        })
            .positive(getLocalizedMessage(messages.delayingTimeMinutesInvalid, lang)),
        occurrence: zod_1.z
            .number({
            // Changed from z.string()
            required_error: getLocalizedMessage(messages.occurrenceRequired, lang),
        })
            .int()
            .positive()
            .max(20), // Ensure it's a valid integer between 1-4
        deductionPercentage: zod_1.z
            .number({
            required_error: getLocalizedMessage(messages.deductionPercentageRequired, lang),
            invalid_type_error: getLocalizedMessage(messages.deductionPercentageInvalid, lang),
        })
            .positive(getLocalizedMessage(messages.deductionPercentageInvalid, lang)),
    });
};
const updateFingerprintSettingsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        allowanceTimeMinutes: zod_1.z
            .number({
            invalid_type_error: getLocalizedMessage(messages.allowanceTimeMinutesInvalid, lang),
        })
            .nonnegative(getLocalizedMessage(messages.allowanceTimeMinutesInvalid, lang))
            .optional(),
        deductions: zod_1.z.array(deductionSchema(lang)).optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.updateFingerprintSettingsSchema = updateFingerprintSettingsSchema;
//# sourceMappingURL=fingerprint-settings.validation.js.map