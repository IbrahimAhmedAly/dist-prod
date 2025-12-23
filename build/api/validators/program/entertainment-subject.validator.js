"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterSubjectsQuerySchema = exports.entertainmentSubjectListQuerySchema = exports.updateEntertainmentSubjectSchema = exports.createEntertainmentSubjectSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const age_group_enum_1 = require("@/domain/enums/age-group.enum");
const gender_enum_1 = require("@/domain/enums/gender.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.entertainmentSubjects.validation.nameRequired, lang),
    ageGroupRequired: getLocalizedMessage(messages_1.messages.entertainmentSubjects.validation.ageGroupRequired, lang),
    invalidAgeGroup: getLocalizedMessage(messages_1.messages.entertainmentSubjects.validation.invalidAgeGroup, lang),
    invalidGender: getLocalizedMessage(messages_1.messages.entertainmentSubjects.validation.invalidGender, lang || "Gender value is not valid"),
    invalidIsActive: getLocalizedMessage(messages_1.messages.entertainmentSubjects.validation.invalidIsActive, lang),
    invalidTranslations: getLocalizedMessage(messages_1.messages.entertainmentSubjects.validation.invalidTranslations, lang),
});
// Translation schema
const translationSchema = zod_1.z.object({
    languageId: zod_1.z.string(),
    name: zod_1.z.string().min(1),
});
const createEntertainmentSubjectSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z
            .string({
            required_error: messages.nameRequired,
        })
            .min(1),
        ageGroupSettingIds: zod_1.z
            .array(zod_1.z.string().uuid())
            .min(1, messages.ageGroupRequired),
        gender: zod_1.z
            .nativeEnum(gender_enum_1.Gender, {
            invalid_type_error: messages.invalidGender,
        })
            .refine((value) => value === gender_enum_1.Gender.MALE || value === gender_enum_1.Gender.FEMALE, {
            message: "Gender must be MALE or FEMALE",
        }),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .strict();
};
exports.createEntertainmentSubjectSchema = createEntertainmentSubjectSchema;
const updateEntertainmentSubjectSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string().min(1).optional(),
        ageGroupSettingIds: zod_1.z.array(zod_1.z.string().uuid()).min(1).optional(),
        gender: zod_1.z
            .nativeEnum(gender_enum_1.Gender, {
            invalid_type_error: messages.invalidGender,
        })
            .refine((value) => value === gender_enum_1.Gender.MALE || value === gender_enum_1.Gender.FEMALE, {
            message: "Gender must be MALE or FEMALE",
        })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .strict();
};
exports.updateEntertainmentSubjectSchema = updateEntertainmentSubjectSchema;
const entertainmentSubjectListQuerySchema = (lang = "en") => {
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
        ageGroups: zod_1.z
            .union([zod_1.z.nativeEnum(age_group_enum_1.AgeGroup), zod_1.z.array(zod_1.z.nativeEnum(age_group_enum_1.AgeGroup))])
            .optional()
            .transform((val) => Array.isArray(val) ? val : val ? [val] : undefined),
        gender: zod_1.z.nativeEnum(gender_enum_1.Gender).optional(),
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
        languageId: zod_1.z.string().uuid().optional(),
    })
        .strict();
};
exports.entertainmentSubjectListQuerySchema = entertainmentSubjectListQuerySchema;
// New schema for filtering by age group and gender
const filterSubjectsQuerySchema = (lang = "en") => {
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
        ageGroups: zod_1.z
            .union([zod_1.z.nativeEnum(age_group_enum_1.AgeGroup), zod_1.z.array(zod_1.z.nativeEnum(age_group_enum_1.AgeGroup))])
            .optional()
            .transform((val) => Array.isArray(val) ? val : val ? [val] : undefined),
        gender: zod_1.z.nativeEnum(gender_enum_1.Gender).optional(),
    })
        .strict();
};
exports.filterSubjectsQuerySchema = filterSubjectsQuerySchema;
//# sourceMappingURL=entertainment-subject.validator.js.map