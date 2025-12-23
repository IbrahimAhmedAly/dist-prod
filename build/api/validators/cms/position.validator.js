"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPositionSchema = exports.updatePositionSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.position.validation.nameRequired, lang),
});
const createPositionSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.union([
            zod_1.z
                .string({
                required_error: validationMessages.nameRequired,
            })
                .min(1, validationMessages.nameRequired),
            zod_1.z
                .array(zod_1.z
                .string({
                required_error: validationMessages.nameRequired,
            })
                .min(1, validationMessages.nameRequired))
                .nonempty("At least one position name is required"),
        ]),
    });
};
exports.createPositionSchema = createPositionSchema;
const updatePositionSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z
            .string({
            required_error: validationMessages.nameRequired,
        })
            .min(1, validationMessages.nameRequired),
    });
};
exports.updatePositionSchema = updatePositionSchema;
//# sourceMappingURL=position.validator.js.map