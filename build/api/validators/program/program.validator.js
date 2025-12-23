"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.programSubjectsQuerySchema = exports.programListQuerySchema = exports.updateProgramSchema = exports.createProgramSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const program_enums_1 = require("@/domain/enums/program.enums");
const education_type_enum_1 = require("@/domain/enums/education-type.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.programs.validation.nameRequired, lang),
    invalidType: getLocalizedMessage(messages_1.messages.programs.validation.invalidType, lang),
    educationTypeRequired: getLocalizedMessage(messages_1.messages.programs.validation.educationTypeRequired, lang),
    gradesRequired: getLocalizedMessage(messages_1.messages.programs.validation.gradesRequired, lang),
    startDateRequired: getLocalizedMessage(messages_1.messages.programs.validation.startDateRequired, lang),
    endDateRequired: getLocalizedMessage(messages_1.messages.programs.validation.endDateRequired, lang),
    invalidDateRange: getLocalizedMessage(messages_1.messages.programs.validation.invalidDateRange, lang),
    subjectsRequired: getLocalizedMessage(messages_1.messages.programs.validation.subjectsRequired, lang),
    invalidPrice: getLocalizedMessage(messages_1.messages.programs.validation.invalidPrice, lang),
    branchRequired: getLocalizedMessage(messages_1.messages.programs.validation.branchRequired, lang),
    hallRequired: getLocalizedMessage(messages_1.messages.programs.validation.hallRequired, lang),
    lessonsRequired: getLocalizedMessage(messages_1.messages.programs.validation.lessonsRequired, lang),
});
const createSubjectSchema = zod_1.z.object({
    subjectId: zod_1.z.string().uuid(),
    grade: zod_1.z.number().min(1).max(12).optional(),
    price: zod_1.z.number().positive(),
});
const baseSchema = {
    name: zod_1.z.string().min(1),
    type: zod_1.z.nativeEnum(program_enums_1.ProgramLocationType),
    educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType),
    startDate: zod_1.z.string().or(zod_1.z.date()),
    endDate: zod_1.z.string().or(zod_1.z.date()),
    programType: zod_1.z.nativeEnum(program_enums_1.ProgramClassification).optional(),
    classDuration: zod_1.z.number().positive().optional(),
    programImage: zod_1.z.string().optional(),
    subjects: zod_1.z.array(createSubjectSchema).min(1),
};
const createProgramSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .discriminatedUnion("type", [
        // AT_HOME schema
        zod_1.z.object(Object.assign(Object.assign({}, baseSchema), { type: zod_1.z.literal(program_enums_1.ProgramLocationType.AT_HOME), grade: zod_1.z.array(zod_1.z.number().min(1).max(12)).min(1) })),
        // AT_CENTER schema
        zod_1.z.object(Object.assign(Object.assign({}, baseSchema), { type: zod_1.z.literal(program_enums_1.ProgramLocationType.AT_CENTER), grade: zod_1.z.array(zod_1.z.number().min(1).max(12)).min(1), classification: zod_1.z.nativeEnum(program_enums_1.Classification), branchId: zod_1.z.string().uuid(), hallId: zod_1.z.string().uuid(), lessonsPerWeek: zod_1.z.number().min(1).max(7) })),
        // ONLINE schema
        zod_1.z.object(Object.assign(Object.assign({}, baseSchema), { type: zod_1.z.literal(program_enums_1.ProgramLocationType.ONLINE), grade: zod_1.z.array(zod_1.z.number().min(1).max(12)).min(1) })),
    ])
        .superRefine((data, ctx) => {
        const startDate = new Date(data.startDate);
        const endDate = new Date(data.endDate);
        const now = new Date();
        if (startDate < now) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: messages.startDateRequired,
                path: ["startDate"],
            });
        }
        if (endDate <= startDate) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: messages.invalidDateRange,
                path: ["endDate"],
            });
        }
    });
};
exports.createProgramSchema = createProgramSchema;
const updateProgramSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .discriminatedUnion("type", [
        // AT_HOME schema
        zod_1.z.object({
            type: zod_1.z.literal(program_enums_1.ProgramLocationType.AT_HOME),
            name: zod_1.z.string().min(1).optional(),
            educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
            grade: zod_1.z.array(zod_1.z.number().min(1).max(12)).optional(),
            startDate: zod_1.z.string().or(zod_1.z.date()).optional(),
            endDate: zod_1.z.string().or(zod_1.z.date()).optional(),
            programType: zod_1.z.nativeEnum(program_enums_1.ProgramClassification).optional(),
            classDuration: zod_1.z.number().positive().optional(),
            programImage: zod_1.z.string().optional(),
            subjects: zod_1.z.array(createSubjectSchema).optional(),
        }),
        // AT_CENTER schema
        zod_1.z.object({
            type: zod_1.z.literal(program_enums_1.ProgramLocationType.AT_CENTER),
            name: zod_1.z.string().min(1).optional(),
            educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
            grade: zod_1.z.array(zod_1.z.number().min(1).max(12)).optional(),
            startDate: zod_1.z.string().or(zod_1.z.date()).optional(),
            endDate: zod_1.z.string().or(zod_1.z.date()).optional(),
            programType: zod_1.z.nativeEnum(program_enums_1.ProgramClassification).optional(),
            classification: zod_1.z.nativeEnum(program_enums_1.Classification).optional(),
            branchId: zod_1.z.string().uuid().optional(),
            hallId: zod_1.z.string().uuid().optional(),
            lessonsPerWeek: zod_1.z.number().min(1).max(7).optional(),
            classDuration: zod_1.z.number().positive().optional(),
            programImage: zod_1.z.string().optional(),
            subjects: zod_1.z.array(createSubjectSchema).optional(),
        }),
        // ONLINE schema
        zod_1.z.object({
            type: zod_1.z.literal(program_enums_1.ProgramLocationType.ONLINE),
            name: zod_1.z.string().min(1).optional(),
            educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
            grade: zod_1.z.array(zod_1.z.number().min(1).max(12)).optional(),
            startDate: zod_1.z.string().or(zod_1.z.date()).optional(),
            endDate: zod_1.z.string().or(zod_1.z.date()).optional(),
            programType: zod_1.z.nativeEnum(program_enums_1.ProgramClassification).optional(),
            classDuration: zod_1.z.number().positive().optional(),
            programImage: zod_1.z.string().optional(),
            subjects: zod_1.z.array(createSubjectSchema).optional(),
        }),
    ])
        .superRefine((data, ctx) => {
        if (data.startDate && data.endDate) {
            const startDate = new Date(data.startDate);
            const endDate = new Date(data.endDate);
            if (endDate <= startDate) {
                ctx.addIssue({
                    code: zod_1.z.ZodIssueCode.custom,
                    message: messages.invalidDateRange,
                    path: ["endDate"],
                });
            }
        }
    });
};
exports.updateProgramSchema = updateProgramSchema;
const programListQuerySchema = (lang = "en") => {
    return zod_1.z.object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 1)),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 10)),
        search: zod_1.z.string().optional(),
        type: zod_1.z.nativeEnum(program_enums_1.ProgramLocationType).optional(),
        educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
    });
};
exports.programListQuerySchema = programListQuerySchema;
const programSubjectsQuerySchema = (lang = "en") => {
    return zod_1.z.object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 1)),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 10)),
        programType: zod_1.z.nativeEnum(program_enums_1.ProgramLocationType).optional(),
        educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
        // Handle the programClassification enum as an optional string then transform it
        programClassification: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (!val)
                return undefined;
            // Validate if the value is one of the enum values
            if (Object.values(program_enums_1.ProgramClassification).includes(val)) {
                return val;
            }
            // Return undefined for invalid values
            return undefined;
        }),
        grade: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (!val)
                return undefined;
            const parsed = Number(val);
            return isNaN(parsed) ? undefined : parsed;
        }),
    });
};
exports.programSubjectsQuerySchema = programSubjectsQuerySchema;
//# sourceMappingURL=program.validator.js.map