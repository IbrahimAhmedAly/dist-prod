"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    salesEmailRequired: getLocalizedMessage(messages_1.messages.contact.validation.salesEmailRequired, lang),
    supportEmailRequired: getLocalizedMessage(messages_1.messages.contact.validation.supportEmailRequired, lang),
    callNumberRequired: getLocalizedMessage(messages_1.messages.contact.validation.callNumberRequired, lang),
    locationRequired: getLocalizedMessage(messages_1.messages.contact.validation.locationRequired, lang),
    whatsappNumberRequired: getLocalizedMessage(messages_1.messages.contact.validation.whatsappNumberRequired, lang),
    dayFromRequired: getLocalizedMessage(messages_1.messages.contact.validation.dayFromRequired, lang),
    dayToRequired: getLocalizedMessage(messages_1.messages.contact.validation.dayToRequired, lang),
    timeFromRequired: getLocalizedMessage(messages_1.messages.contact.validation.timeFromRequired, lang),
    timeToRequired: getLocalizedMessage(messages_1.messages.contact.validation.timeToRequired, lang),
    invalidUrl: getLocalizedMessage(messages_1.messages.contact.validation.invalidUrl, lang),
    invalidPhoneNumber: getLocalizedMessage(messages_1.messages.contact.validation.invalidPhoneNumber, lang),
});
const contactSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        salesEmail: zod_1.z.string({
            required_error: messages.salesEmailRequired,
        }),
        supportEmail: zod_1.z.string({
            required_error: messages.supportEmailRequired,
        }),
        callNumber: zod_1.z
            .string({
            required_error: messages.callNumberRequired,
        })
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: messages.invalidPhoneNumber,
        }),
        anotherCallNumber: zod_1.z
            .string()
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: messages.invalidPhoneNumber,
        })
            .optional(),
        location: zod_1.z.string({
            required_error: messages.locationRequired,
        }),
        whatsappNumber: zod_1.z
            .string({
            required_error: messages.whatsappNumberRequired,
        })
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: messages.invalidPhoneNumber,
        }),
        dayFrom: zod_1.z.string({
            required_error: messages.dayFromRequired,
        }),
        dayTo: zod_1.z.string({
            required_error: messages.dayToRequired,
        }),
        timeFrom: zod_1.z.string({
            required_error: messages.timeFromRequired,
        }),
        timeTo: zod_1.z.string({
            required_error: messages.timeToRequired,
        }),
    });
};
exports.contactSchema = contactSchema;
//# sourceMappingURL=contact.validator.js.map