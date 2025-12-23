"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBookingSchema = void 0;
const zod_1 = require("zod");
const booking_enums_1 = require("@/domain/enums/booking.enums");
const messages_1 = require("@/utils/i18n/messages");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    bookingTypeRequired: getLocalizedMessage(messages_1.messages.booking.validation.bookingTypeRequired, lang),
    educationTypeRequired: getLocalizedMessage(messages_1.messages.booking.validation.educationTypeRequired, lang),
    programClassificationRequired: getLocalizedMessage(messages_1.messages.booking.validation.programClassificationRequired, lang),
    programIdRequired: getLocalizedMessage(messages_1.messages.booking.validation.programIdRequired, lang),
    studentIdsRequired: getLocalizedMessage(messages_1.messages.booking.validation.studentIdsRequired, lang),
    subjectsRequired: getLocalizedMessage(messages_1.messages.booking.validation.subjectsRequired, lang),
    gradeRequired: getLocalizedMessage(messages_1.messages.booking.validation.gradeRequired, lang),
    totalAmountRequired: getLocalizedMessage(messages_1.messages.booking.validation.totalAmountRequired, lang),
    invalidGrade: getLocalizedMessage(messages_1.messages.booking.validation.invalidGrade, lang),
});
// Updated base schema with common fields for all booking types
const baseBookingSchema = {
    bookingType: zod_1.z.nativeEnum(booking_enums_1.BookingType),
    educationType: zod_1.z.nativeEnum(booking_enums_1.EducationType),
    studentIds: zod_1.z.array(zod_1.z.string().uuid()).min(1),
    grade: zod_1.z.number().int().min(1).max(12),
    totalAmount: zod_1.z.number().positive(),
    preferredStartDate: zod_1.z.string().datetime().optional(), // NEW: ISO datetime string
};
const bookingSubjectClassPreferenceSchema = zod_1.z.object({
    classNumber: zod_1.z.number().int().positive(),
    preferredDay: zod_1.z.nativeEnum(client_1.DayOfWeek),
    preferredStartTime: zod_1.z
        .string()
        .regex(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .optional(), // Validates HH:MM format
});
// Updated subject schema for curriculum bookings
const bookingSubjectSchema = zod_1.z.object({
    subjectId: zod_1.z.string().uuid(),
    programId: zod_1.z.string().uuid(),
    numberOfClasses: zod_1.z.number().int().positive(),
    pricePerClass: zod_1.z.number().positive(),
    subTotal: zod_1.z.number().positive(),
    distributeClasses: zod_1.z.boolean().optional().default(false),
    classPreferences: zod_1.z.array(bookingSubjectClassPreferenceSchema).min(1), // NEW: Required array of preferences
});
const createBookingSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    const schema = zod_1.z
        .discriminatedUnion("educationType", [
        // Kuwait path
        zod_1.z.object(Object.assign(Object.assign({}, baseBookingSchema), { educationType: zod_1.z.literal(booking_enums_1.EducationType.KUWAIT), programClassification: zod_1.z.enum([
                booking_enums_1.ProgramClassification.FOUNDATION,
                booking_enums_1.ProgramClassification.CURRICULUM,
            ]), programId: zod_1.z.string().uuid().optional(), subjects: zod_1.z.array(bookingSubjectSchema).min(1).optional() })),
        // British path
        zod_1.z.object(Object.assign(Object.assign({}, baseBookingSchema), { educationType: zod_1.z.literal(booking_enums_1.EducationType.BRITISH), subjects: zod_1.z.array(bookingSubjectSchema).min(1) })),
        // American path
        zod_1.z.object(Object.assign(Object.assign({}, baseBookingSchema), { educationType: zod_1.z.literal(booking_enums_1.EducationType.AMERICAN), subjects: zod_1.z.array(bookingSubjectSchema).min(1) })),
    ])
        .superRefine((data, ctx) => {
        // Kuwait-specific validation
        if (data.educationType === booking_enums_1.EducationType.KUWAIT) {
            if (data.programClassification === booking_enums_1.ProgramClassification.FOUNDATION) {
                if (!data.programId) {
                    ctx.addIssue({
                        code: zod_1.z.ZodIssueCode.custom,
                        message: "Kuwait FOUNDATION bookings require programId",
                        path: ["programId"],
                    });
                }
            }
            else if (data.programClassification === booking_enums_1.ProgramClassification.CURRICULUM) {
                if (!data.subjects || data.subjects.length === 0) {
                    ctx.addIssue({
                        code: zod_1.z.ZodIssueCode.custom,
                        message: "Kuwait CURRICULUM bookings require subjects",
                        path: ["subjects"],
                    });
                }
            }
        }
        // FIXED: Validate classPreferences for curriculum bookings
        // Check if subjects exist and is defined before accessing
        if ("subjects" in data && data.subjects && data.subjects.length > 0) {
            data.subjects.forEach((subject, subjectIndex) => {
                // Validate classPreferences length matches numberOfClasses
                if (subject.classPreferences.length !== subject.numberOfClasses) {
                    ctx.addIssue({
                        code: zod_1.z.ZodIssueCode.custom,
                        message: `Number of class preferences (${subject.classPreferences.length}) must match numberOfClasses (${subject.numberOfClasses})`,
                        path: [`subjects.${subjectIndex}.classPreferences`],
                    });
                }
                // Validate classNumber sequence
                const classNumbers = subject.classPreferences
                    .map((cp) => cp.classNumber)
                    .sort((a, b) => a - b);
                const expectedSequence = Array.from({ length: subject.numberOfClasses }, (_, i) => i + 1);
                if (JSON.stringify(classNumbers) !== JSON.stringify(expectedSequence)) {
                    ctx.addIssue({
                        code: zod_1.z.ZodIssueCode.custom,
                        message: `Class numbers must be sequential from 1 to ${subject.numberOfClasses}`,
                        path: [`subjects.${subjectIndex}.classPreferences`],
                    });
                }
                // FIXED: Validate each subject's subtotal calculation
                const calculatedSubTotal = subject.numberOfClasses * subject.pricePerClass;
                if (Math.abs(calculatedSubTotal - subject.subTotal) > 0.01) {
                    ctx.addIssue({
                        code: zod_1.z.ZodIssueCode.custom,
                        message: "Subject subtotal must be equal to numberOfClasses * pricePerClass",
                        path: [`subjects.${subjectIndex}.subTotal`],
                    });
                }
            });
            // FIXED: Validate pricing calculations
            // Calculate total after we've confirmed subjects exists
            const calculatedTotal = data.subjects.reduce((sum, subject) => sum + subject.subTotal, 0);
            if (Math.abs(calculatedTotal - data.totalAmount) > 0.01) {
                ctx.addIssue({
                    code: zod_1.z.ZodIssueCode.custom,
                    message: "Total amount must match the sum of subject subtotals",
                    path: ["totalAmount"],
                });
            }
        }
    });
    return schema;
};
exports.createBookingSchema = createBookingSchema;
//# sourceMappingURL=booking.validator.js.map