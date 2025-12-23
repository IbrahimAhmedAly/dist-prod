"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBlogSchema = exports.createBlogSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    titleRequired: getLocalizedMessage(messages_1.messages.blog.validation.titleRequired, lang),
    descriptionRequired: getLocalizedMessage(messages_1.messages.blog.validation.descriptionRequired, lang),
    imageRequired: getLocalizedMessage(messages_1.messages.blog.validation.imageRequired, lang),
    invalidDate: getLocalizedMessage(messages_1.messages.blog.validation.invalidDate, lang),
    statusRequired: getLocalizedMessage(messages_1.messages.blog.validation.statusRequired, lang),
    invalidStatus: getLocalizedMessage(messages_1.messages.blog.validation.invalidStatus, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.blog.validation.languageIdRequired, lang),
    translationTitleRequired: getLocalizedMessage(messages_1.messages.blog.validation.translationTitleRequired, lang),
    translationDescriptionRequired: getLocalizedMessage(messages_1.messages.blog.validation.translationDescriptionRequired, lang),
});
const createTranslationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        languageId: zod_1.z.string({
            required_error: messages.languageIdRequired,
        }),
        title: zod_1.z.string({
            required_error: messages.translationTitleRequired,
        }),
        description: zod_1.z.string({
            required_error: messages.translationDescriptionRequired,
        }),
    });
};
const blogSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z.string({
            required_error: messages.titleRequired,
        }),
        description: zod_1.z.string({
            required_error: messages.descriptionRequired,
        }),
        image: zod_1.z.string({
            required_error: messages.imageRequired,
        }),
        readTime: zod_1.z.string().nullable().optional(),
        publishedDate: zod_1.z
            .string()
            .datetime({ message: messages.invalidDate })
            .nullable()
            .optional(),
        category: zod_1.z.string().nullable().optional(),
        status: zod_1.z
            .enum(["PUBLISHED", "DRAFT"], {
            required_error: messages.statusRequired,
            invalid_type_error: messages.invalidStatus,
        })
            .optional()
            .default("DRAFT"),
        // Add translations support
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
exports.createBlogSchema = blogSchema;
exports.updateBlogSchema = blogSchema;
//# sourceMappingURL=blog.validator.js.map