"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.finishAcademicYearSchema = exports.startAcademicYearSchema = exports.updateAcademicYearSchema = exports.createAcademicYearSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    yearRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.yearRequired, lang),
    invalidYear: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.invalidYear, lang),
    numberOfSemestersRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.numberOfSemestersRequired, lang),
    invalidNumberOfSemesters: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.invalidNumberOfSemesters, lang),
    educationTypeRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.educationTypeRequired, lang),
    invalidEducationType: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.invalidEducationType, lang),
    semestersRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.semestersRequired, lang),
    semesterNumberRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.semesterNumberRequired, lang),
    nameEnRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.nameEnRequired, lang),
    nameArRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.nameArRequired, lang),
    startDateRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.startDateRequired, lang),
    endDateRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.endDateRequired, lang),
    endDateAfterStartDate: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.endDateAfterStartDate, lang),
    examNightsStartDateRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.examNightsStartDateRequired, lang),
    examNightsEndDateRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.examNightsEndDateRequired, lang),
    examNightsEndDateAfterStartDate: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.examNightsEndDateAfterStartDate, lang),
    finalRevisionStartDateRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.finalRevisionStartDateRequired, lang),
    finalRevisionEndDateRequired: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.finalRevisionEndDateRequired, lang),
    finalRevisionEndDateAfterStartDate: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.finalRevisionEndDateAfterStartDate, lang),
    semesterCountMismatch: getLocalizedMessage(messages_1.messages.academicYearMessages.validation.semesterCountMismatch, lang),
});
// Schema for semester objects
const createSemesterSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        semesterNumber: zod_1.z.number({
            required_error: messages.semesterNumberRequired,
        }),
        nameEn: zod_1.z.string({
            required_error: messages.nameEnRequired,
        }),
        nameAr: zod_1.z.string({
            required_error: messages.nameArRequired,
        }),
        startDate: zod_1.z.coerce.date({
            required_error: messages.startDateRequired,
        }),
        endDate: zod_1.z.coerce.date({
            required_error: messages.endDateRequired,
        }),
        examNightsStartDate: zod_1.z.coerce.date({
            required_error: messages.examNightsStartDateRequired,
        }),
        examNightsEndDate: zod_1.z.coerce.date({
            required_error: messages.examNightsEndDateRequired,
        }),
        finalRevisionStartDate: zod_1.z.coerce.date({
            required_error: messages.finalRevisionStartDateRequired,
        }),
        finalRevisionEndDate: zod_1.z.coerce.date({
            required_error: messages.finalRevisionEndDateRequired,
        }),
    })
        .refine((data) => data.endDate > data.startDate, {
        message: messages.endDateAfterStartDate,
        path: ["endDate"],
    })
        .refine((data) => data.examNightsEndDate > data.examNightsStartDate, {
        message: messages.examNightsEndDateAfterStartDate,
        path: ["examNightsEndDate"],
    })
        .refine((data) => data.finalRevisionEndDate > data.finalRevisionStartDate, {
        message: messages.finalRevisionEndDateAfterStartDate,
        path: ["finalRevisionEndDate"],
    });
};
// Schema for update semester objects
const updateSemesterSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        id: zod_1.z.string().optional(),
        semesterNumber: zod_1.z.number().optional(),
        nameEn: zod_1.z.string().optional(),
        nameAr: zod_1.z.string().optional(),
        startDate: zod_1.z.coerce.date().optional(),
        endDate: zod_1.z.coerce.date().optional(),
        examNightsStartDate: zod_1.z.coerce.date().optional(),
        examNightsEndDate: zod_1.z.coerce.date().optional(),
        finalRevisionStartDate: zod_1.z.coerce.date().optional(),
        finalRevisionEndDate: zod_1.z.coerce.date().optional(),
    })
        .refine((data) => {
        if (data.startDate && data.endDate) {
            return data.endDate > data.startDate;
        }
        return true;
    }, {
        message: messages.endDateAfterStartDate,
        path: ["endDate"],
    })
        .refine((data) => {
        if (data.examNightsStartDate && data.examNightsEndDate) {
            return data.examNightsEndDate > data.examNightsStartDate;
        }
        return true;
    }, {
        message: messages.examNightsEndDateAfterStartDate,
        path: ["examNightsEndDate"],
    })
        .refine((data) => {
        if (data.finalRevisionStartDate && data.finalRevisionEndDate) {
            return data.finalRevisionEndDate > data.finalRevisionStartDate;
        }
        return true;
    }, {
        message: messages.finalRevisionEndDateAfterStartDate,
        path: ["finalRevisionEndDate"],
    });
};
// Create academic year schema
const createAcademicYearSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        year: zod_1.z
            .string({
            required_error: messages.yearRequired,
        })
            .regex(/^\d{4}$/, {
            message: messages.invalidYear,
        }),
        numberOfSemesters: zod_1.z
            .number({
            required_error: messages.numberOfSemestersRequired,
        })
            .int()
            .min(1)
            .max(4),
        educationType: zod_1.z.enum([client_1.EducationType.KWT, client_1.EducationType.BRITISH, client_1.EducationType.AMERICAN], {
            required_error: messages.educationTypeRequired,
            invalid_type_error: messages.invalidEducationType,
        }),
        isActive: zod_1.z.boolean().optional().default(true),
        semesters: zod_1.z.array(createSemesterSchema(lang), {
            required_error: messages.semestersRequired,
        }),
    })
        .refine((data) => data.semesters.length === data.numberOfSemesters, {
        message: messages.semesterCountMismatch,
        path: ["semesters"],
    });
};
exports.createAcademicYearSchema = createAcademicYearSchema;
// Update academic year schema
const updateAcademicYearSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        year: zod_1.z
            .string()
            .regex(/^\d{4}$/, {
            message: messages.invalidYear,
        })
            .optional(),
        numberOfSemesters: zod_1.z.number().int().min(1).max(4).optional(),
        educationType: zod_1.z
            .enum([
            client_1.EducationType.KWT,
            client_1.EducationType.BRITISH,
            client_1.EducationType.AMERICAN,
        ])
            .optional(),
        isActive: zod_1.z.boolean().optional(),
        semesters: zod_1.z.array(updateSemesterSchema(lang)).optional(),
    })
        .refine((data) => {
        if (data.numberOfSemesters && data.semesters) {
            return data.semesters.length === data.numberOfSemesters;
        }
        return true;
    }, {
        message: messages.semesterCountMismatch,
        path: ["semesters"],
    });
};
exports.updateAcademicYearSchema = updateAcademicYearSchema;
// Schema for starting an academic year
const startAcademicYearSchema = () => {
    return zod_1.z.object({
        id: zod_1.z.string(),
    });
};
exports.startAcademicYearSchema = startAcademicYearSchema;
// Schema for finishing an academic year
const finishAcademicYearSchema = () => {
    return zod_1.z.object({
        id: zod_1.z.string(),
    });
};
exports.finishAcademicYearSchema = finishAcademicYearSchema;
//# sourceMappingURL=academic-year.validation.js.map