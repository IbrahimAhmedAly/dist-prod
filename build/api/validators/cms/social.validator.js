"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socialSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidUrl: getLocalizedMessage(messages_1.messages.social.validation.invalidUrl, lang),
    invalidWhatsapp: getLocalizedMessage(messages_1.messages.social.validation.invalidWhatsapp, lang),
    invalidEmail: getLocalizedMessage(messages_1.messages.social.validation.invalidEmail, lang),
});
const socialSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        facebook: zod_1.z.string().url({ message: messages.invalidUrl }).optional(),
        instagram: zod_1.z.string().url({ message: messages.invalidUrl }).optional(),
        whatsapp: zod_1.z
            .string()
            .regex(/^\+?[1-9]\d{1,14}$/, { message: messages.invalidWhatsapp })
            .optional(),
        gmailLink: zod_1.z.string().email({ message: messages.invalidEmail }).optional(),
        playStore: zod_1.z.string().url({ message: messages.invalidUrl }).optional(),
        appStore: zod_1.z.string().url({ message: messages.invalidUrl }).optional(),
    });
};
exports.socialSchema = socialSchema;
//# sourceMappingURL=social.validator.js.map