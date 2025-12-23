"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCustodyTypeSchema = exports.createCustodyTypeSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidName: {
        en: "Name is required and must be at least 2 characters",
        ar: "الاسم مطلوب ويجب أن يكون على الأقل حرفين",
    },
    invalidNameAr: {
        en: "Arabic name is required and must be at least 2 characters",
        ar: "الاسم العربي مطلوب ويجب أن يكون على الأقل حرفين",
    },
    nameMaxLength: {
        en: "Name must not exceed 100 characters",
        ar: "الاسم يجب ألا يتجاوز 100 حرف",
    },
    nameArMaxLength: {
        en: "Arabic name must not exceed 100 characters",
        ar: "الاسم العربي يجب ألا يتجاوز 100 حرف",
    },
});
const createCustodyTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z
            .string()
            .min(2, {
            message: getLocalizedMessage(messages.invalidName, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameMaxLength, lang),
        })
            .trim(),
        nameAr: zod_1.z
            .string()
            .min(2, {
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameArMaxLength, lang),
        })
            .trim(),
    });
};
exports.createCustodyTypeSchema = createCustodyTypeSchema;
const updateCustodyTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z
            .string()
            .min(2, {
            message: getLocalizedMessage(messages.invalidName, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameMaxLength, lang),
        })
            .trim()
            .optional(),
        nameAr: zod_1.z
            .string()
            .min(2, {
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameArMaxLength, lang),
        })
            .trim()
            .optional(),
    })
        .refine((data) => data.name || data.nameAr, {
        message: lang === "ar"
            ? "يجب تقديم اسم واحد على الأقل للتحديث"
            : "At least one field must be provided for update",
    });
};
exports.updateCustodyTypeSchema = updateCustodyTypeSchema;
//# sourceMappingURL=custody-type.validation.js.map