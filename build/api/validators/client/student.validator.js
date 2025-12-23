"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStudentSchema = void 0;
const zod_1 = require("zod");
const student_enums_1 = require("@/domain/enums/student-enums");
const user_enum_1 = require("@/domain/enums/user.enum");
const messages_1 = require("@/utils/i18n/messages");
const student_dto_1 = require("@/domain/dto/client/student.dto");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    studentNameRequired: getLocalizedMessage(messages_1.messages.student.validation.studentNameRequired, lang),
    phoneNumberRequired: getLocalizedMessage(messages_1.messages.student.validation.phoneNumberRequired, lang),
    phoneNumberInvalid: getLocalizedMessage(messages_1.messages.student.validation.phoneNumberInvalid, lang),
    civilIdRequired: getLocalizedMessage(messages_1.messages.student.validation.civilIdRequired, lang),
    civilIdInvalid: getLocalizedMessage(messages_1.messages.student.validation.civilIdInvalid, lang),
    relationshipRequired: getLocalizedMessage(messages_1.messages.student.validation.relationshipRequired, lang),
    gradeRequired: getLocalizedMessage(messages_1.messages.student.validation.gradeRequired, lang),
    gradeInvalid: getLocalizedMessage(messages_1.messages.student.validation.gradeInvalid, lang),
    birthdateRequired: getLocalizedMessage(messages_1.messages.student.validation.birthdateRequired, lang),
    genderRequired: getLocalizedMessage(messages_1.messages.student.validation.genderRequired, lang),
    nationalityRequired: getLocalizedMessage(messages_1.messages.student.validation.nationalityRequired, lang),
});
const createStudentSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        studentName: zod_1.z.string().min(1, { message: messages.studentNameRequired }),
        parentName: zod_1.z.string().optional(),
        phoneNumber: zod_1.z
            .string()
            .min(8, { message: messages.phoneNumberInvalid })
            .max(15, { message: messages.phoneNumberInvalid }),
        civilId: zod_1.z
            .string()
            .min(8, { message: messages.civilIdInvalid })
            .max(12, { message: messages.civilIdInvalid }),
        relationship: zod_1.z.nativeEnum(student_enums_1.Relationship, {
            errorMap: () => ({ message: messages.relationshipRequired }),
        }),
        grade: zod_1.z
            .number()
            .int()
            .min(1, { message: messages.gradeInvalid })
            .max(12, { message: messages.gradeInvalid }),
        birthdate: zod_1.z
            .string()
            .or(zod_1.z.date())
            .refine((val) => {
            const date = new Date(val);
            return !isNaN(date.getTime());
        }, { message: messages.birthdateRequired }),
        gender: zod_1.z.nativeEnum(user_enum_1.Gender, {
            errorMap: () => ({ message: messages.genderRequired }),
        }),
        nationality: zod_1.z.string().min(1, { message: messages.nationalityRequired }),
        school: zod_1.z.string().optional(),
        address: zod_1.z.string().optional(),
        zoneId: zod_1.z.string().uuid().optional(),
        profileImage: zod_1.z.string().optional(),
        // New optional fields
        medicalIssueStatus: zod_1.z.nativeEnum(student_dto_1.IssueStatus).optional(),
        pickupMethod: zod_1.z.nativeEnum(student_dto_1.PickupMethod).optional(),
    })
        .strict(); // Prevent additional properties
};
exports.createStudentSchema = createStudentSchema;
//# sourceMappingURL=student.validator.js.map