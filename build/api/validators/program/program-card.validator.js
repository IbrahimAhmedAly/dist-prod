"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.programCardListQuerySchema = exports.updateProgramCardSchema = exports.createProgramCardSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const program_type_enum_1 = require("@/domain/enums/program-type.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    titleRequired: getLocalizedMessage(messages_1.messages.programCards.validation.titleRequired, lang),
    descriptionRequired: getLocalizedMessage(messages_1.messages.programCards.validation.descriptionRequired, lang),
    imageRequired: getLocalizedMessage(messages_1.messages.programCards.validation.imageRequired, lang),
    invalidType: getLocalizedMessage(messages_1.messages.programCards.validation.invalidType, lang),
});
const createProgramCardSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z.string().min(1, { message: messages.titleRequired }),
        description: zod_1.z.string().min(1, { message: messages.descriptionRequired }),
        image: zod_1.z.string().min(1, { message: messages.imageRequired }),
        type: zod_1.z.nativeEnum(program_type_enum_1.ProgramType, { message: messages.invalidType }),
    });
};
exports.createProgramCardSchema = createProgramCardSchema;
const updateProgramCardSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z.string().min(1, { message: messages.titleRequired }).optional(),
        description: zod_1.z
            .string()
            .min(1, { message: messages.descriptionRequired })
            .optional(),
        image: zod_1.z.string().min(1, { message: messages.imageRequired }).optional(),
        type: zod_1.z
            .nativeEnum(program_type_enum_1.ProgramType, { message: messages.invalidType })
            .optional(),
    });
};
exports.updateProgramCardSchema = updateProgramCardSchema;
const programCardListQuerySchema = (lang = "en") => {
    return zod_1.z.object({
        search: zod_1.z.string().optional(),
        type: zod_1.z.nativeEnum(program_type_enum_1.ProgramType).optional(),
    });
};
exports.programCardListQuerySchema = programCardListQuerySchema;
//# sourceMappingURL=program-card.validator.js.map