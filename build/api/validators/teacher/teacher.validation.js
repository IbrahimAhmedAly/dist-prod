"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTeacherSchema = exports.createTeacherSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const gender_enum_1 = require("@/domain/enums/gender.enum");
const academic_degree_enum_1 = require("@/domain/enums/academic-degree.enum");
const education_type_enum_1 = require("@/domain/enums/education-type.enum");
const day_of_week_enum_1 = require("@/domain/enums/day-of-week.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.nameRequired, lang),
    nameArRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.nameArRequired, lang),
    civilIdRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.civilIdRequired, lang),
    civilIdInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.civilIdInvalid, lang),
    nationalityRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.nationalityRequired, lang),
    genderRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.genderRequired, lang),
    genderInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.genderInvalid, lang),
    phoneNumberRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.phoneNumberRequired, lang),
    phoneNumberInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.phoneNumberInvalid, lang),
    academicDegreeRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.academicDegreeRequired, lang),
    academicDegreeInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.academicDegreeInvalid, lang),
    educationTypeRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.educationTypeRequired, lang),
    educationTypeInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.educationTypeInvalid, lang),
    specializationRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.specializationRequired, lang),
    universityRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.universityRequired, lang),
    yearsOfExperienceRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.yearsOfExperienceRequired, lang),
    yearsOfExperienceInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.yearsOfExperienceInvalid, lang),
    academicYearIdRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.academicYearIdRequired, lang),
    gradesRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.gradesRequired, lang),
    gradesInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.gradesInvalid, lang),
    zoneToZoneGroupIdsRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.zoneIdsRequired, lang),
    subjectGradesRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.subjectGradesRequired, lang),
    subjectIdRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.subjectIdRequired, lang),
    gradeRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.gradeRequired, lang),
    gradeInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.gradeInvalid, lang),
    priceRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.priceRequired, lang),
    priceInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.priceInvalid, lang),
    availabilityRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.availabilityRequired, lang),
    semesterIdRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.semesterIdRequired, lang),
    dayRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.dayRequired, lang),
    dayInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.dayInvalid, lang),
    startTimeRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.startTimeRequired, lang),
    startTimeInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.startTimeInvalid, lang),
    endTimeRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.endTimeRequired, lang),
    endTimeInvalid: getLocalizedMessage(messages_1.messages.teacherMessages.validation.endTimeInvalid, lang),
    endTimeAfterStartTime: getLocalizedMessage(messages_1.messages.teacherMessages.validation.endTimeAfterStartTime, lang),
    teachingCertificationsLimit: getLocalizedMessage(messages_1.messages.teacherMessages.validation.teachingCertificationsLimit, lang),
    fileRequired: getLocalizedMessage(messages_1.messages.teacherMessages.validation.fileRequired, lang),
});
// Schema for availability
const createAvailabilitySchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        semesterId: zod_1.z.string({
            required_error: messages.semesterIdRequired,
        }),
        day: zod_1.z.nativeEnum(day_of_week_enum_1.DayOfWeek, {
            required_error: messages.dayRequired,
            invalid_type_error: messages.dayInvalid,
        }),
        startTime: zod_1.z
            .string({
            required_error: messages.startTimeRequired,
        })
            .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
            message: messages.startTimeInvalid,
        }),
        endTime: zod_1.z
            .string({
            required_error: messages.endTimeRequired,
        })
            .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
            message: messages.endTimeInvalid,
        }),
    })
        .refine((data) => {
        const start = data.startTime.split(":").map(Number);
        const end = data.endTime.split(":").map(Number);
        const startMinutes = start[0] * 60 + start[1];
        const endMinutes = end[0] * 60 + end[1];
        return endMinutes > startMinutes;
    }, {
        message: messages.endTimeAfterStartTime,
        path: ["endTime"],
    });
};
// Schema for subject-grade-price mapping
const createSubjectGradeSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        subjectId: zod_1.z.string({
            required_error: messages.subjectIdRequired,
        }),
        grade: zod_1.z
            .number({
            required_error: messages.gradeRequired,
        })
            .int()
            .min(1)
            .max(12),
        price: zod_1.z
            .number({
            required_error: messages.priceRequired,
        })
            .positive({
            message: messages.priceInvalid,
        }),
    });
};
// Schema for teaching certification
const createCertificationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        file: zod_1.z.string({
            required_error: messages.fileRequired,
        }),
    });
};
// Create teacher schema
const createTeacherSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string({
            required_error: messages.nameRequired,
        }),
        nameAr: zod_1.z.string({
            required_error: messages.nameArRequired,
        }),
        email: zod_1.z
            .string({
            required_error: "Email is required",
        })
            .email({
            message: "Invalid email format",
        }),
        password: zod_1.z
            .string({
            required_error: "Password is required",
        })
            .min(8, {
            message: "Password must be at least 8 characters long",
        }),
        civilId: zod_1.z
            .string({
            required_error: messages.civilIdRequired,
        })
            .min(8, {
            message: messages.civilIdInvalid,
        })
            .max(12, {
            message: messages.civilIdInvalid,
        }),
        nationality: zod_1.z.string({
            required_error: messages.nationalityRequired,
        }),
        gender: zod_1.z.nativeEnum(gender_enum_1.Gender, {
            required_error: messages.genderRequired,
            invalid_type_error: messages.genderInvalid,
        }),
        ownsCar: zod_1.z.boolean().default(false),
        phoneNumber: zod_1.z
            .string({
            required_error: messages.phoneNumberRequired,
        })
            .min(8, {
            message: messages.phoneNumberInvalid,
        }),
        academicDegree: zod_1.z.nativeEnum(academic_degree_enum_1.AcademicDegree, {
            required_error: messages.academicDegreeRequired,
            invalid_type_error: messages.academicDegreeInvalid,
        }),
        educationType: zod_1.z.nativeEnum(education_type_enum_1.EducationType, {
            required_error: messages.educationTypeRequired,
            invalid_type_error: messages.educationTypeInvalid,
        }),
        specialization: zod_1.z.string({
            required_error: messages.specializationRequired,
        }),
        university: zod_1.z.string({
            required_error: messages.universityRequired,
        }),
        yearsOfExperience: zod_1.z
            .number({
            required_error: messages.yearsOfExperienceRequired,
        })
            .int()
            .min(0, {
            message: messages.yearsOfExperienceInvalid,
        }),
        wamdNumber: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional().default(true),
        academicYearId: zod_1.z.string({
            required_error: messages.academicYearIdRequired,
        }),
        grades: zod_1.z.array(zod_1.z.number().int().min(1).max(12)).min(1, {
            message: messages.gradesRequired,
        }),
        // Relations
        zoneToZoneGroupIds: zod_1.z.array(zod_1.z.string()).min(1, {
            message: messages.zoneToZoneGroupIdsRequired,
        }),
        teachingCertifications: zod_1.z
            .array(createCertificationSchema(lang))
            .max(3, {
            message: messages.teachingCertificationsLimit,
        })
            .optional()
            .default([]),
        subjectGrades: zod_1.z.array(createSubjectGradeSchema(lang)).min(1, {
            message: messages.subjectGradesRequired,
        }),
        availability: zod_1.z.array(createAvailabilitySchema(lang)).min(1, {
            message: messages.availabilityRequired,
        }),
    });
};
exports.createTeacherSchema = createTeacherSchema;
// Update availability schema
const updateAvailabilitySchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        id: zod_1.z.string().optional(),
        semesterId: zod_1.z.string({
            required_error: messages.semesterIdRequired,
        }),
        day: zod_1.z.nativeEnum(day_of_week_enum_1.DayOfWeek, {
            required_error: messages.dayRequired,
            invalid_type_error: messages.dayInvalid,
        }),
        startTime: zod_1.z
            .string({
            required_error: messages.startTimeRequired,
        })
            .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
            message: messages.startTimeInvalid,
        }),
        endTime: zod_1.z
            .string({
            required_error: messages.endTimeRequired,
        })
            .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
            message: messages.endTimeInvalid,
        }),
    })
        .refine((data) => {
        const start = data.startTime.split(":").map(Number);
        const end = data.endTime.split(":").map(Number);
        const startMinutes = start[0] * 60 + start[1];
        const endMinutes = end[0] * 60 + end[1];
        return endMinutes > startMinutes;
    }, {
        message: messages.endTimeAfterStartTime,
        path: ["endTime"],
    });
};
// Update subject-grade schema
const updateSubjectGradeSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().optional(),
        subjectId: zod_1.z.string({
            required_error: messages.subjectIdRequired,
        }),
        grade: zod_1.z
            .number({
            required_error: messages.gradeRequired,
        })
            .int()
            .min(1)
            .max(12),
        price: zod_1.z
            .number({
            required_error: messages.priceRequired,
        })
            .positive({
            message: messages.priceInvalid,
        }),
    });
};
// Update certification schema
const updateCertificationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().optional(),
        file: zod_1.z.string({
            required_error: messages.fileRequired,
        }),
    });
};
// Update teacher schema
const updateTeacherSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        email: zod_1.z
            .string()
            .email({
            message: "Invalid email format",
        })
            .optional(),
        password: zod_1.z
            .string()
            .min(8, {
            message: "Password must be at least 8 characters long",
        })
            .optional(),
        name: zod_1.z.string().optional(),
        nameAr: zod_1.z.string().optional(),
        civilId: zod_1.z
            .string()
            .min(8, {
            message: messages.civilIdInvalid,
        })
            .max(12, {
            message: messages.civilIdInvalid,
        })
            .optional(),
        nationality: zod_1.z.string().optional(),
        gender: zod_1.z
            .nativeEnum(gender_enum_1.Gender, {
            invalid_type_error: messages.genderInvalid,
        })
            .optional(),
        ownsCar: zod_1.z.boolean().optional(),
        phoneNumber: zod_1.z
            .string()
            .min(8, {
            message: messages.phoneNumberInvalid,
        })
            .optional(),
        academicDegree: zod_1.z
            .nativeEnum(academic_degree_enum_1.AcademicDegree, {
            invalid_type_error: messages.academicDegreeInvalid,
        })
            .optional(),
        educationType: zod_1.z
            .nativeEnum(education_type_enum_1.EducationType, {
            invalid_type_error: messages.educationTypeInvalid,
        })
            .optional(),
        specialization: zod_1.z.string().optional(),
        university: zod_1.z.string().optional(),
        yearsOfExperience: zod_1.z
            .number()
            .int()
            .min(0, {
            message: messages.yearsOfExperienceInvalid,
        })
            .optional(),
        wamdNumber: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
        academicYearId: zod_1.z.string().optional(),
        grades: zod_1.z
            .array(zod_1.z.number().int().min(1).max(12))
            .min(1, {
            message: messages.gradesRequired,
        })
            .optional(),
        // Relations
        zoneToZoneGroupIds: zod_1.z.array(zod_1.z.string()).optional(),
        teachingCertifications: zod_1.z
            .array(updateCertificationSchema(lang))
            .max(3, {
            message: messages.teachingCertificationsLimit,
        })
            .optional(),
        subjectGrades: zod_1.z.array(updateSubjectGradeSchema(lang)).optional(),
        availability: zod_1.z.array(updateAvailabilitySchema(lang)).optional(),
    });
};
exports.updateTeacherSchema = updateTeacherSchema;
//# sourceMappingURL=teacher.validation.js.map