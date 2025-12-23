"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subjectListQuerySchema = exports.updateSubjectSchema = exports.createSubjectSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const education_type_enum_1 = require("@/domain/enums/education-type.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.subjects.validation.nameRequired, lang),
    educationTypeRequired: getLocalizedMessage(messages_1.messages.subjects.validation.educationTypeRequired, lang),
    gradesRequired: getLocalizedMessage(messages_1.messages.subjects.validation.gradesRequired, lang),
    gradeMin: getLocalizedMessage(messages_1.messages.subjects.validation.gradeMin, lang),
    gradeMax: getLocalizedMessage(messages_1.messages.subjects.validation.gradeMax, lang),
    invalidGrades: getLocalizedMessage(messages_1.messages.subjects.validation.invalidGrades, lang),
    duplicateGrades: getLocalizedMessage(messages_1.messages.subjects.validation.duplicateGrades, lang),
    invalidImage: getLocalizedMessage(messages_1.messages.subjects.validation.invalidImage, lang),
    invalidTranslations: getLocalizedMessage(messages_1.messages.subjects.validation.invalidTranslations, lang),
});
// Translation schema
const translationSchema = zod_1.z.object({
    languageId: zod_1.z.string(),
    name: zod_1.z.string().min(1),
});
const createSubjectSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z
            .string({
            required_error: messages.nameRequired,
        })
            .min(1),
        educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType, {
            required_error: messages.educationTypeRequired,
        }),
        grades: zod_1.z
            .array(zod_1.z
            .number()
            .min(1, { message: messages.gradeMin })
            .max(12, { message: messages.gradeMax }))
            .min(1, { message: messages.gradesRequired })
            .refine((grades) => new Set(grades).size === grades.length, {
            message: messages.duplicateGrades,
        }),
        image: zod_1.z.string().url().optional(),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .strict();
};
exports.createSubjectSchema = createSubjectSchema;
const updateSubjectSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string().min(1).optional(),
        educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
        grades: zod_1.z
            .array(zod_1.z
            .number()
            .min(1, { message: messages.gradeMin })
            .max(12, { message: messages.gradeMax }))
            .refine((grades) => !grades || new Set(grades).size === grades.length, {
            message: messages.duplicateGrades,
        })
            .optional(),
        image: zod_1.z.string().url().optional(),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .strict();
};
exports.updateSubjectSchema = updateSubjectSchema;
const subjectListQuerySchema = (lang = "en") => {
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
        educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType).optional(),
        languageId: zod_1.z.string().uuid().optional(),
    })
        .strict();
};
exports.subjectListQuerySchema = subjectListQuerySchema;
//# sourceMappingURL=subject.validator.js.map