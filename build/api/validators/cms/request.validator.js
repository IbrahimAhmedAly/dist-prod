"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRequestStatusSchema = exports.createRequestSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    phoneRequired: getLocalizedMessage(messages_1.messages.request.validation.phoneRequired, lang),
    titleRequired: getLocalizedMessage(messages_1.messages.request.validation.titleRequired, lang),
    subjectRequired: getLocalizedMessage(messages_1.messages.request.validation.subjectRequired, lang),
    typeRequired: getLocalizedMessage(messages_1.messages.request.validation.typeRequired, lang),
    invalidPhone: getLocalizedMessage(messages_1.messages.request.validation.invalidPhone, lang),
    invalidType: getLocalizedMessage(messages_1.messages.request.validation.invalidType, lang),
    statusRequired: getLocalizedMessage(messages_1.messages.request.validation.statusRequired, lang),
    invalidStatus: getLocalizedMessage(messages_1.messages.request.validation.invalidStatus, lang),
});
const createRequestSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        phone: zod_1.z
            .string({
            required_error: messages.phoneRequired,
        })
            .regex(/^\+?[1-9]\d{1,14}$/, {
            message: messages.invalidPhone,
        }),
        title: zod_1.z.string({
            required_error: messages.titleRequired,
        }),
        subject: zod_1.z.string({
            required_error: messages.subjectRequired,
        }),
        type: zod_1.z.enum(["SUGGESTION", "COMPLAINT", "INQUIRY"], {
            required_error: messages.typeRequired,
            invalid_type_error: messages.invalidType,
        }),
    });
};
exports.createRequestSchema = createRequestSchema;
const updateRequestStatusSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        status: zod_1.z.enum(["OPEN", "CLOSED"], {
            required_error: messages.statusRequired,
            invalid_type_error: messages.invalidStatus,
        }),
    });
};
exports.updateRequestStatusSchema = updateRequestStatusSchema;
//# sourceMappingURL=request.validator.js.map