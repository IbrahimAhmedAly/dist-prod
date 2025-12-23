"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.termsConditionsSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    titleRequired: getLocalizedMessage(messages_1.messages.termsConditions.validation.titleRequired, lang),
    titleMaxLength: getLocalizedMessage(messages_1.messages.termsConditions.validation.titleMaxLength, lang),
    descriptionRequired: getLocalizedMessage(messages_1.messages.termsConditions.validation.descriptionRequired, lang),
    descriptionMaxLength: getLocalizedMessage(messages_1.messages.termsConditions.validation.descriptionMaxLength, lang),
    imageRequired: getLocalizedMessage(messages_1.messages.termsConditions.validation.imageRequired, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.termsConditions.validation.languageIdRequired, lang),
    translationTitleRequired: getLocalizedMessage(messages_1.messages.termsConditions.validation.translationTitleRequired, lang),
    translationDescriptionRequired: getLocalizedMessage(messages_1.messages.termsConditions.validation.translationDescriptionRequired, lang),
});
const createTranslationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        languageId: zod_1.z.string({
            required_error: messages.languageIdRequired,
        }),
        title: zod_1.z
            .string({
            required_error: messages.translationTitleRequired,
        })
            .max(220, {
            message: messages.titleMaxLength,
        }),
        description: zod_1.z
            .string({
            required_error: messages.translationDescriptionRequired,
        })
            .max(2000, {
            message: messages.descriptionMaxLength,
        }),
    });
};
const termsConditionsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z
            .string({
            required_error: messages.titleRequired,
        })
            .max(220, {
            message: messages.titleMaxLength,
        }),
        description: zod_1.z
            .string({
            required_error: messages.descriptionRequired,
        })
            .max(2000, {
            message: messages.descriptionMaxLength,
        }),
        image: zod_1.z.string({
            required_error: messages.imageRequired,
        }),
        // Add translations support
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
exports.termsConditionsSchema = termsConditionsSchema;
//# sourceMappingURL=terms-conditions.validator.js.map