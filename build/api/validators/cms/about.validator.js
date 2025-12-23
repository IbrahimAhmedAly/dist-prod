"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aboutSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    titleRequired: getLocalizedMessage(messages_1.messages.about.validation.titleRequired, lang),
    titleMaxLength: getLocalizedMessage(messages_1.messages.about.validation.titleMaxLength, lang),
    descriptionRequired: getLocalizedMessage(messages_1.messages.about.validation.descriptionRequired, lang),
    descriptionMaxLength: getLocalizedMessage(messages_1.messages.about.validation.descriptionMaxLength, lang),
    imageRequired: getLocalizedMessage(messages_1.messages.about.validation.imageRequired, lang),
    invalidUrl: getLocalizedMessage(messages_1.messages.about.validation.invalidUrl, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.about.validation.languageIdRequired, lang),
    translationTitleRequired: getLocalizedMessage(messages_1.messages.about.validation.translationTitleRequired, lang),
    translationDescriptionRequired: getLocalizedMessage(messages_1.messages.about.validation.translationDescriptionRequired, lang),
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
            .max(200, {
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
const aboutSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        // Default (English) fields
        title: zod_1.z
            .string({
            required_error: messages.titleRequired,
        })
            .max(200, {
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
        totalActiveStudents: zod_1.z.number().optional(),
        availableProgramsAndCamps: zod_1.z.number().optional(),
        availableEducationalCourses: zod_1.z.number().optional(),
        // Optional translations for non-English languages
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
exports.aboutSchema = aboutSchema;
//# sourceMappingURL=about.validator.js.map