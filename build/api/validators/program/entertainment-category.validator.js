"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryListQuerySchema = exports.updateEntertainmentCategorySchema = exports.createEntertainmentCategorySchema = void 0;
// src/api/validators/program/entertainment-category.validator.ts
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.entertainmentCategories.validation.nameRequired, lang),
    entertainmentSubjectIdsRequired: getLocalizedMessage(messages_1.messages.entertainmentCategories.validation.entertainmentSubjectIdsRequired, lang),
    invalidTranslations: getLocalizedMessage(messages_1.messages.entertainmentCategories.validation.invalidTranslations, lang),
    nameMinLength: getLocalizedMessage(messages_1.messages.entertainmentCategories.validation.nameMinLength, lang),
    isActiveRequired: getLocalizedMessage(messages_1.messages.entertainmentCategories.validation.isActiveRequired, lang),
});
// Translation schema
const translationSchema = zod_1.z.object({
    languageId: zod_1.z.string(),
    name: zod_1.z.string().min(1),
});
const createEntertainmentCategorySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z
            .string({
            required_error: messages.nameRequired,
        })
            .min(1, { message: messages.nameMinLength }),
        entertainmentSubjectIds: zod_1.z
            .array(zod_1.z.string().uuid(), {
            required_error: messages.entertainmentSubjectIdsRequired,
        })
            .min(1, { message: messages.entertainmentSubjectIdsRequired }),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .strict();
};
exports.createEntertainmentCategorySchema = createEntertainmentCategorySchema;
const updateEntertainmentCategorySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string().min(1, { message: messages.nameMinLength }).optional(),
        isActive: zod_1.z.boolean().optional(),
        entertainmentSubjectIds: zod_1.z.array(zod_1.z.string().uuid()).optional(),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .strict();
};
exports.updateEntertainmentCategorySchema = updateEntertainmentCategorySchema;
const categoryListQuerySchema = (lang = "en") => {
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
        languageId: zod_1.z.string().uuid().optional(),
    })
        .strict();
};
exports.categoryListQuerySchema = categoryListQuerySchema;
//# sourceMappingURL=entertainment-category.validator.js.map