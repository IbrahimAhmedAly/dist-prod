"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateZoneGroupSchema = exports.createZoneGroupSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.zoneGroups.validation.nameRequired, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.zoneGroups.validation.languageIdRequired, lang),
    translationNameRequired: getLocalizedMessage(messages_1.messages.zoneGroups.validation.translationNameRequired, lang),
    englishInTranslations: getLocalizedMessage(messages_1.messages.zoneGroups.errors.englishInTranslations, lang),
});
// Schema for translation objects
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
// Create zone group schema
const createZoneGroupSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string({
            required_error: messages.nameRequired,
        }),
        isActive: zod_1.z.boolean().optional().default(true),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    })
        .refine((data) => (0, translationValidators_1.hasNoEnglishTranslations)(data.translations), {
        message: messages.englishInTranslations,
        path: ["translations"],
    });
};
exports.createZoneGroupSchema = createZoneGroupSchema;
// Update zone group schema - same as create but all fields optional
const updateZoneGroupSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    })
        .refine((data) => (0, translationValidators_1.hasNoEnglishTranslations)(data.translations), {
        message: messages.englishInTranslations,
        path: ["translations"],
    });
};
exports.updateZoneGroupSchema = updateZoneGroupSchema;
//# sourceMappingURL=zone-group.validation.js.map