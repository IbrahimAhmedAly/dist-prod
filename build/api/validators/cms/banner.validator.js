"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBannerSchema = exports.createBannerSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
// Utility function for localization
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// Base validation messages
const createValidationMessages = (lang) => ({
    imageRequired: getLocalizedMessage(messages_1.messages.banners.validation.imageRequired, lang),
    invalidUrl: getLocalizedMessage(messages_1.messages.banners.validation.invalidUrl, lang),
    bannersRequired: getLocalizedMessage(messages_1.messages.banners.validation.bannersRequired, lang),
    minBanners: getLocalizedMessage(messages_1.messages.banners.validation.minBanners, lang),
    maxBanners: getLocalizedMessage(messages_1.messages.banners.validation.maxBanners, lang),
    invalidPlatform: "Invalid platform type. Supported platforms are 'mobile' and 'website'.",
});
// Reusable image schema
const createImageSchema = (lang) => zod_1.z
    .string({
    required_error: createValidationMessages(lang).imageRequired,
})
    .url({
    message: createValidationMessages(lang).invalidUrl,
});
// Define platform enum
const BannerPlatformEnum = zod_1.z.enum(["mobile", "website"], {
    invalid_type_error: createValidationMessages("en").invalidPlatform,
});
// Reusable banner schema
const createBannerItemSchema = (lang) => zod_1.z.object({
    image: createImageSchema(lang),
    textEn: zod_1.z.string().optional(),
    textAr: zod_1.z.string().optional(),
    hasText: zod_1.z.boolean().default(false),
    hasButton: zod_1.z.boolean().default(false),
    bannerPlatform: BannerPlatformEnum,
});
// Main schema with configuration
const BANNER_CONFIG = {
    MIN_BANNERS: 1,
    MAX_BANNERS: 10,
};
const createBannerSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        banners: zod_1.z
            .array(createBannerItemSchema(lang), {
            required_error: messages.bannersRequired,
        })
            .min(BANNER_CONFIG.MIN_BANNERS, {
            message: messages.minBanners,
        })
            .max(BANNER_CONFIG.MAX_BANNERS, {
            message: messages.maxBanners,
        }),
    })
        .strict();
};
exports.createBannerSchema = createBannerSchema;
exports.updateBannerSchema = exports.createBannerSchema;
//# sourceMappingURL=banner.validator.js.map