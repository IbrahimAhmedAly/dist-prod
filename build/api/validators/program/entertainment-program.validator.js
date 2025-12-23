"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.programListQuerySchema = exports.updateEntertainmentProgramSchema = exports.createEntertainmentProgramSchema = void 0;
// src/api/validators/program/entertainment-program.validator.ts
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const age_group_enum_1 = require("@/domain/enums/age-group.enum");
const day_of_week_enum_1 = require("@/domain/enums/day-of-week.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.nameRequired, lang),
    ageGroupRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.ageGroupRequired, lang),
    branchIdRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.branchIdRequired, lang),
    hallIdRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.hallIdRequired, lang),
    startDateRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.startDateRequired, lang),
    endDateRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.endDateRequired, lang),
    subjectAssignmentsRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.subjectAssignmentsRequired, lang),
    programGroupsRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.programGroupsRequired, lang),
    invalidProgramGroups: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.invalidProgramGroups, lang),
    invalidTranslations: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.invalidTranslations, lang),
    invalidSubjectAssignments: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.invalidSubjectAssignments, lang),
    invalidDateRange: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.invalidDateRange, lang),
    invalidPrices: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.invalidPrices, lang),
    groupNameRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.groupNameRequired, lang),
    daysRequired: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.daysRequired, lang),
    invalidDays: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.invalidDays, lang),
    duplicateGroupNames: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.duplicateGroupNames, lang),
    maxGroupsExceeded: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.maxGroupsExceeded, lang),
    tooManyDays: getLocalizedMessage(messages_1.messages.entertainmentPrograms.validation.tooManyDays, lang),
});
// Translation schema
const translationSchema = zod_1.z.object({
    languageId: zod_1.z.string(),
    name: zod_1.z.string().min(1),
});
// Program Group schema with DayOfWeek enum
const programGroupSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    days: zod_1.z.array(zod_1.z.nativeEnum(day_of_week_enum_1.DayOfWeek)).min(1).max(3),
});
// Subject Assignment schema with DayOfWeek enum
const subjectAssignmentSchema = zod_1.z.object({
    entertainmentSubjectId: zod_1.z.string().uuid(),
    day: zod_1.z.nativeEnum(day_of_week_enum_1.DayOfWeek),
    hallClassId: zod_1.z.string().uuid(),
});
const createEntertainmentProgramSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z
            .string({
            required_error: messages.nameRequired,
        })
            .min(1),
        ageGroup: zod_1.z.nativeEnum(age_group_enum_1.AgeGroup, {
            required_error: messages.ageGroupRequired,
        }),
        illustration: zod_1.z.string().url().optional(),
        image: zod_1.z.string().url().optional(),
        branchId: zod_1.z
            .string({
            required_error: messages.branchIdRequired,
        })
            .uuid(),
        hallId: zod_1.z
            .string({
            required_error: messages.hallIdRequired,
        })
            .uuid(),
        startDate: zod_1.z
            .string({
            required_error: messages.startDateRequired,
        })
            .or(zod_1.z.date()),
        endDate: zod_1.z
            .string({
            required_error: messages.endDateRequired,
        })
            .or(zod_1.z.date()),
        programGroups: zod_1.z
            .array(programGroupSchema, {
            required_error: messages.programGroupsRequired,
        })
            .min(1)
            .max(2),
        subjectAssignments: zod_1.z
            .array(subjectAssignmentSchema, {
            required_error: messages.subjectAssignmentsRequired,
        })
            .min(1),
        dayPrice: zod_1.z.number().positive().or(zod_1.z.string()).optional(),
        weekPrice: zod_1.z.number().positive().or(zod_1.z.string()).optional(),
        monthPrice: zod_1.z.number().positive().or(zod_1.z.string()).optional(),
        translations: zod_1.z.array(translationSchema).optional(),
    })
        .refine((data) => {
        const startDate = new Date(data.startDate);
        const endDate = new Date(data.endDate);
        return startDate < endDate;
    }, {
        message: messages.invalidDateRange,
        path: ["endDate"],
    })
        .refine((data) => {
        // Check for duplicate group names
        const groupNames = data.programGroups.map((g) => g.name);
        return new Set(groupNames).size === groupNames.length;
    }, {
        message: messages.duplicateGroupNames,
        path: ["programGroups"],
    });
};
exports.createEntertainmentProgramSchema = createEntertainmentProgramSchema;
const updateEntertainmentProgramSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        name: zod_1.z.string().min(1).optional(),
        ageGroup: zod_1.z.nativeEnum(age_group_enum_1.AgeGroup).optional(),
        ageGroupSettingId: zod_1.z.string().uuid().optional(),
        illustration: zod_1.z.string().url().optional().nullable(),
        image: zod_1.z.string().url().optional().nullable(),
        branchId: zod_1.z.string().uuid().optional(),
        hallId: zod_1.z.string().uuid().optional(),
        startDate: zod_1.z.string().or(zod_1.z.date()).optional(),
        endDate: zod_1.z.string().or(zod_1.z.date()).optional(),
        isActive: zod_1.z.boolean().optional(),
        programGroups: zod_1.z.array(programGroupSchema).min(1).max(2).optional(),
        subjectAssignments: zod_1.z.array(subjectAssignmentSchema).min(1).optional(),
        dayPrice: zod_1.z.number().positive().or(zod_1.z.string()).optional().nullable(),
        weekPrice: zod_1.z.number().positive().or(zod_1.z.string()).optional().nullable(),
        monthPrice: zod_1.z.number().positive().or(zod_1.z.string()).optional().nullable(),
        translations: zod_1.z.array(translationSchema).optional(),
        // New fields
        programType: zod_1.z.enum(["single", "multi"]).optional(),
        enableBreak: zod_1.z.boolean().optional(),
        breakAfterClass: zod_1.z
            .number()
            .int()
            .positive()
            .lte(10)
            .optional()
            .nullable(),
        breakMinutes: zod_1.z.number().int().min(5).max(60).optional().nullable(),
    })
        .refine((data) => {
        if (data.startDate && data.endDate) {
            const startDate = new Date(data.startDate);
            const endDate = new Date(data.endDate);
            return startDate < endDate;
        }
        return true;
    }, {
        message: messages.invalidDateRange,
        path: ["endDate"],
    })
        .refine((data) => {
        // Check for duplicate group names if programGroups are provided
        if (data.programGroups && data.programGroups.length > 0) {
            const groupNames = data.programGroups.map((g) => g.name);
            return new Set(groupNames).size === groupNames.length;
        }
        return true;
    }, {
        message: messages.duplicateGroupNames,
        path: ["programGroups"],
    })
        .refine((data) => {
        // If enableBreak is true, both breakAfterClass and breakMinutes should be provided
        if (data.enableBreak === true) {
            return (data.breakAfterClass !== undefined &&
                data.breakAfterClass !== null &&
                data.breakMinutes !== undefined &&
                data.breakMinutes !== null);
        }
        return true;
    }, {
        message: "When breaks are enabled, both breakAfterClass and breakMinutes must be provided",
        path: ["enableBreak"],
    })
        .refine((data) => {
        // Ensure breakAfterClass and breakMinutes are set to null when enableBreak is false
        if (data.enableBreak === false) {
            // We check for undefined because they might not be in the payload at all
            return ((data.breakAfterClass === undefined ||
                data.breakAfterClass === null) &&
                (data.breakMinutes === undefined || data.breakMinutes === null));
        }
        return true;
    }, {
        message: "When breaks are disabled, breakAfterClass and breakMinutes should not be provided",
        path: ["enableBreak"],
    });
};
exports.updateEntertainmentProgramSchema = updateEntertainmentProgramSchema;
const programListQuerySchema = (lang = "en") => {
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
        ageGroup: zod_1.z.nativeEnum(age_group_enum_1.AgeGroup).optional(),
        branchId: zod_1.z.string().uuid().optional(),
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
        startDate: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? new Date(val) : undefined)),
        endDate: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? new Date(val) : undefined)),
    })
        .strict();
};
exports.programListQuerySchema = programListQuerySchema;
//# sourceMappingURL=entertainment-program.validator.js.map