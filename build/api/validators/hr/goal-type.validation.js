"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGoalTypeSchema = exports.createGoalTypeSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidNameEn: {
        en: "English name is required",
        ar: "الاسم باللغة الإنجليزية مطلوب",
    },
    invalidNameAr: {
        en: "Arabic name is required",
        ar: "الاسم باللغة العربية مطلوب",
    },
    nameEnTooShort: {
        en: "English name must be at least 2 characters long",
        ar: "الاسم باللغة الإنجليزية يجب أن يكون على الأقل 2 أحرف",
    },
    nameArTooShort: {
        en: "Arabic name must be at least 2 characters long",
        ar: "الاسم باللغة العربية يجب أن يكون على الأقل 2 أحرف",
    },
    nameEnTooLong: {
        en: "English name must be less than 100 characters",
        ar: "الاسم باللغة الإنجليزية يجب أن يكون أقل من 100 حرف",
    },
    nameArTooLong: {
        en: "Arabic name must be less than 100 characters",
        ar: "الاسم باللغة العربية يجب أن يكون أقل من 100 حرف",
    },
});
const createGoalTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        nameEn: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidNameEn, lang),
        })
            .min(2, {
            message: getLocalizedMessage(messages.nameEnTooShort, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameEnTooLong, lang),
        }),
        nameAr: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        })
            .min(2, {
            message: getLocalizedMessage(messages.nameArTooShort, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameArTooLong, lang),
        }),
    });
};
exports.createGoalTypeSchema = createGoalTypeSchema;
const updateGoalTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        nameEn: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidNameEn, lang),
        })
            .min(2, {
            message: getLocalizedMessage(messages.nameEnTooShort, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameEnTooLong, lang),
        })
            .optional(),
        nameAr: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        })
            .min(2, {
            message: getLocalizedMessage(messages.nameArTooShort, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameArTooLong, lang),
        })
            .optional(),
    });
};
exports.updateGoalTypeSchema = updateGoalTypeSchema;
//# sourceMappingURL=goal-type.validation.js.map