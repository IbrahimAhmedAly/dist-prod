"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.supervisorTypeListQuerySchema = exports.supervisorTypeParamsSchema = exports.updateSupervisorTypeSchema = exports.createSupervisorTypeSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
// Helper function to get localized validation messages
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// Create validation messages based on language
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.supervisorType.validation.nameRequired, lang),
    invalidName: getLocalizedMessage(messages_1.messages.supervisorType.validation.invalidName, lang),
    translationsInvalid: getLocalizedMessage(messages_1.messages.supervisorType.validation.translationsInvalid, lang),
    invalidId: getLocalizedMessage(messages_1.messages.supervisorType.validation.invalidId, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.supervisorType.validation.languageIdRequired, lang),
    invalidLanguageId: getLocalizedMessage(messages_1.messages.supervisorType.validation.invalidLanguageId, lang),
    translationNameRequired: getLocalizedMessage(messages_1.messages.supervisorType.validation.translationNameRequired, lang),
});
// Schema for creating a supervisor type
const createSupervisorTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string().min(1, { message: messages.nameRequired }),
        translations: zod_1.z
            .array(zod_1.z.object({
            languageId: zod_1.z.string(),
            name: zod_1.z
                .string()
                .min(1, { message: messages.translationNameRequired }),
        }))
            .optional(),
    });
};
exports.createSupervisorTypeSchema = createSupervisorTypeSchema;
// Schema for updating a supervisor type
const updateSupervisorTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string().min(1, { message: messages.invalidName }).optional(),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z
            .array(zod_1.z.object({
            languageId: zod_1.z.string(),
            name: zod_1.z
                .string()
                .min(1, { message: messages.translationNameRequired }),
        }))
            .optional(),
    });
};
exports.updateSupervisorTypeSchema = updateSupervisorTypeSchema;
// Schema for route params
const supervisorTypeParamsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().uuid({ message: messages.invalidId }),
    });
};
exports.supervisorTypeParamsSchema = supervisorTypeParamsSchema;
// Schema for query parameters
const supervisorTypeListQuerySchema = (lang = "en") => {
    return zod_1.z
        .object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 1)),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 10)),
        search: zod_1.z.string().optional(),
        isActive: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (val === "true")
                return true;
            if (val === "false")
                return false;
            return undefined;
        }),
    })
        .strict();
};
exports.supervisorTypeListQuerySchema = supervisorTypeListQuerySchema;
//# sourceMappingURL=supervisor-type.validation.js.map