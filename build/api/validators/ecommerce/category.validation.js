"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCategorySchema = exports.createCategorySchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.categories.validation.nameRequired, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.categories.validation.languageIdRequired, lang),
    translationNameRequired: getLocalizedMessage(messages_1.messages.categories.validation.translationNameRequired, lang),
    englishInTranslations: getLocalizedMessage(messages_1.messages.categories.errors.englishInTranslations, lang),
});
const createTranslationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        languageId: zod_1.z.string({
            required_error: messages.languageIdRequired,
        }),
        name: zod_1.z.string({
            required_error: messages.translationNameRequired,
        }),
    });
};
const createCategorySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string({
            required_error: messages.nameRequired,
        }),
        image: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    })
        .refine((data) => (0, translationValidators_1.hasNoEnglishTranslations)(data.translations), {
        message: createValidationMessages(lang).englishInTranslations,
        path: ["translations"],
    });
};
exports.createCategorySchema = createCategorySchema;
const updateCategorySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string().optional(),
        image: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    })
        .refine((data) => (0, translationValidators_1.hasNoEnglishTranslations)(data.translations), {
        message: createValidationMessages(lang).englishInTranslations,
        path: ["translations"],
    });
};
exports.updateCategorySchema = updateCategorySchema;
//# sourceMappingURL=category.validation.js.map