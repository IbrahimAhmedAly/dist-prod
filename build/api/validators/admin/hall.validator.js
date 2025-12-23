"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hallsByProgramTypeSchema = exports.updateHallSchema = exports.createHallSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const program_type_1 = require("@domain/enums/program-type");
const gender_enum_1 = require("@/domain/enums/gender.enum");
const hall_enms_1 = require("@/domain/enums/hall.enms");
const timeRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.hall.validation.nameRequired, lang),
    hallNoRequired: getLocalizedMessage(messages_1.messages.hall.validation.hallNoRequired, lang),
    programTypeRequired: getLocalizedMessage(messages_1.messages.hall.validation.programTypeRequired, lang),
    branchRequired: getLocalizedMessage(messages_1.messages.hall.validation.branchRequired, lang),
    genderRequired: getLocalizedMessage(messages_1.messages.hall.validation.genderRequired, lang),
    timeFromRequired: getLocalizedMessage(messages_1.messages.hall.validation.timeFromRequired, lang),
    timeToRequired: getLocalizedMessage(messages_1.messages.hall.validation.timeToRequired, lang),
    invalidTimeFormat: getLocalizedMessage(messages_1.messages.hall.validation.invalidTimeFormat, lang),
    numberOfClassesRequired: getLocalizedMessage(messages_1.messages.hall.validation.numberOfClassesRequired, lang),
    daysRequired: getLocalizedMessage(messages_1.messages.hall.validation.daysRequired, lang),
    invalidDays: getLocalizedMessage(messages_1.messages.hall.validation.invalidDays, lang),
    classificationRequired: getLocalizedMessage(messages_1.messages.hall.validation.classificationRequired, lang),
    capacityRequired: getLocalizedMessage(messages_1.messages.hall.validation.capacityRequired, lang),
    classNumberRequired: getLocalizedMessage(messages_1.messages.hall.validation.classNumberRequired, lang),
    // Break-related validation messages can remain for backward compatibility
});
const hallClassSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        classNumber: zod_1.z.number({
            required_error: validationMessages.classNumberRequired,
        }),
        timeFrom: zod_1.z
            .string({
            required_error: validationMessages.timeFromRequired,
        })
            .regex(timeRegex, validationMessages.invalidTimeFormat),
        timeTo: zod_1.z
            .string({
            required_error: validationMessages.timeToRequired,
        })
            .regex(timeRegex, validationMessages.invalidTimeFormat),
        gender: zod_1.z.nativeEnum(gender_enum_1.Gender).optional(), // Optional gender for hall classes
    });
};
// Base schema without refinement
const baseHallSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z
            .string({
            required_error: validationMessages.nameRequired,
        })
            .min(1, validationMessages.nameRequired),
        hallNo: zod_1.z
            .string({
            required_error: validationMessages.hallNoRequired,
        })
            .min(1, validationMessages.hallNoRequired),
        programType: zod_1.z.nativeEnum(program_type_1.ProgramType, {
            required_error: validationMessages.programTypeRequired,
        }),
        // coachId removed
        branchId: zod_1.z
            .string({
            required_error: validationMessages.branchRequired,
        })
            .uuid(),
        gender: zod_1.z.nativeEnum(gender_enum_1.Gender, {
            required_error: validationMessages.genderRequired,
        }),
        timeFrom: zod_1.z
            .string({
            required_error: validationMessages.timeFromRequired,
        })
            .regex(timeRegex, validationMessages.invalidTimeFormat),
        timeTo: zod_1.z
            .string({
            required_error: validationMessages.timeToRequired,
        })
            .regex(timeRegex, validationMessages.invalidTimeFormat),
        numberOfClasses: zod_1.z
            .number({
            required_error: validationMessages.numberOfClassesRequired,
        })
            .min(1),
        enableCapacity: zod_1.z.boolean().default(false),
        capacity: zod_1.z.number().optional(),
        capacityAssumption: zod_1.z.number().optional(),
        days: zod_1.z
            .array(zod_1.z
            .number()
            .min(1, validationMessages.invalidDays)
            .max(7, validationMessages.invalidDays))
            .min(1, validationMessages.daysRequired)
            .refine((days) => {
            const uniqueDays = new Set(days);
            return uniqueDays.size === days.length;
        }, {
            message: getLocalizedMessage(messages_1.messages.hall.validation.duplicateDays, lang),
        }),
        classification: zod_1.z.nativeEnum(hall_enms_1.HallClassification, {
            required_error: validationMessages.classificationRequired,
        }),
        status: zod_1.z.nativeEnum(hall_enms_1.HallStatus).default(hall_enms_1.HallStatus.ACTIVE),
        // Add new hallType field
        hallType: zod_1.z.nativeEnum(hall_enms_1.HallType).default(hall_enms_1.HallType.SINGLE),
        // hasBreak, breakDuration, breakAfterClass removed
        hallClasses: zod_1.z.array(hallClassSchema(lang)),
    });
};
// Add refinement to create schema
const createHallSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return baseHallSchema(lang).refine((data) => !data.enableCapacity || (data.enableCapacity && data.capacity), {
        message: validationMessages.capacityRequired,
        path: ["capacity"],
    });
    // Break-related refinements removed
};
exports.createHallSchema = createHallSchema;
// Create update schema by making base schema partial and then adding refinement
const updateHallSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return baseHallSchema(lang)
        .partial()
        .refine((data) => !data.enableCapacity || (data.enableCapacity && data.capacity), {
        message: validationMessages.capacityRequired,
        path: ["capacity"],
    });
    // Break-related refinements removed
};
exports.updateHallSchema = updateHallSchema;
const hallsByProgramTypeSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        type: zod_1.z.nativeEnum(program_type_1.ProgramType, {
            required_error: getLocalizedMessage(messages_1.messages.hall.validation.programTypeRequired, lang),
            invalid_type_error: getLocalizedMessage(messages_1.messages.hall.errors.invalidProgramType, lang),
        }),
        branchId: zod_1.z.string().uuid().optional(),
        gender: zod_1.z.nativeEnum(gender_enum_1.Gender).optional(),
        page: zod_1.z.coerce.number().int().positive().optional().default(1),
        limit: zod_1.z.coerce.number().int().positive().optional().default(10),
    });
};
exports.hallsByProgramTypeSchema = hallsByProgramTypeSchema;
//# sourceMappingURL=hall.validator.js.map