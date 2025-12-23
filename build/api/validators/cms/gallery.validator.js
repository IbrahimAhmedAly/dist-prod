"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGallerySchema = exports.createGallerySchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    titleRequired: getLocalizedMessage(messages_1.messages.gallery.validation.titleRequired, lang),
    bannerImageRequired: getLocalizedMessage(messages_1.messages.gallery.validation.bannerImageRequired, lang),
    invalidUrl: getLocalizedMessage(messages_1.messages.gallery.validation.invalidUrl, lang),
    imagesRequired: getLocalizedMessage(messages_1.messages.gallery.validation.imagesRequired, lang),
    minImages: getLocalizedMessage(messages_1.messages.gallery.validation.minImages, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.gallery.validation.languageIdRequired, lang),
    translationTitleRequired: getLocalizedMessage(messages_1.messages.gallery.validation.translationTitleRequired, lang),
});
const imageUrlSchema = (lang) => zod_1.z.string({
    required_error: createValidationMessages(lang).invalidUrl,
});
const createTranslationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        languageId: zod_1.z
            .string({
            required_error: messages.languageIdRequired,
        })
            .refine((value) => value !== "en", {
            message: "English translations are not allowed",
        }),
        title: zod_1.z.string({
            required_error: messages.translationTitleRequired,
        }),
    });
};
const createGallerySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z.string({
            required_error: messages.titleRequired,
        }),
        bannerImage: imageUrlSchema(lang),
        images: zod_1.z
            .array(imageUrlSchema(lang), {
            required_error: messages.imagesRequired,
        })
            .min(1, {
            message: messages.minImages,
        }),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
exports.createGallerySchema = createGallerySchema;
exports.updateGallerySchema = exports.createGallerySchema;
//# sourceMappingURL=gallery.validator.js.map