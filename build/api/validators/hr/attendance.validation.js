"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateClockTimeSchema = exports.updateAttendanceSchema = exports.createAttendanceSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    invalidDate: {
        en: "Date is required and must be valid",
        ar: "التاريخ مطلوب ويجب أن يكون صالحًا",
    },
    invalidClockIn: {
        en: "Clock-in time must be a valid date",
        ar: "وقت تسجيل الدخول يجب أن يكون تاريخًا صالحًا",
    },
    invalidClockOut: {
        en: "Clock-out time must be a valid date",
        ar: "وقت تسجيل الخروج يجب أن يكون تاريخًا صالحًا",
    },
    clockOutBeforeClockIn: {
        en: "Clock-out time cannot be before clock-in time",
        ar: "لا يمكن أن يكون وقت تسجيل الخروج قبل وقت تسجيل الدخول",
    },
    invalidAbsenceDays: {
        en: "Absence days must be a non-negative number",
        ar: "أيام الغياب يجب أن تكون رقمًا غير سالب",
    },
    invalidLateMinutes: {
        en: "Late minutes must be a non-negative number",
        ar: "دقائق التأخير يجب أن تكون رقمًا غير سالب",
    },
    invalidOverTimeMinutes: {
        en: "Overtime minutes must be a non-negative number",
        ar: "دقائق العمل الإضافي يجب أن تكون رقمًا غير سالب",
    },
    invalidStatus: {
        en: "Invalid attendance status",
        ar: "حالة الحضور غير صالحة",
    },
    clockTimeRequired: {
        en: "Either clock-in or clock-out time is required",
        ar: "يجب توفير وقت تسجيل الدخول أو وقت تسجيل الخروج",
    },
});
const createAttendanceSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        employeeId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        date: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidDate, lang),
            }),
        }),
        clockIn: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidClockIn, lang),
            }),
        })
            .optional(),
        clockOut: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidClockOut, lang),
            }),
        })
            .optional(),
        absenceDays: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidAbsenceDays, lang),
        })
            .default(0),
        absenceReason: zod_1.z.string().optional(),
        lateMinutes: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidLateMinutes, lang),
        })
            .default(0),
        overTimeMinutes: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidOverTimeMinutes, lang),
        })
            .default(0),
        status: zod_1.z.nativeEnum(client_1.AttendanceStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        }),
    })
        .refine((data) => {
        if (data.clockIn && data.clockOut) {
            return data.clockOut > data.clockIn;
        }
        return true;
    }, {
        message: getLocalizedMessage(messages.clockOutBeforeClockIn, lang),
        path: ["clockOut"],
    });
};
exports.createAttendanceSchema = createAttendanceSchema;
const updateAttendanceSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        date: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidDate, lang),
            }),
        })
            .optional(),
        clockIn: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidClockIn, lang),
            }),
        })
            .optional(),
        clockOut: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidClockOut, lang),
            }),
        })
            .optional(),
        absenceDays: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidAbsenceDays, lang),
        })
            .optional(),
        absenceReason: zod_1.z.string().optional(),
        lateMinutes: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidLateMinutes, lang),
        })
            .optional(),
        overTimeMinutes: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidOverTimeMinutes, lang),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.AttendanceStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
    })
        .refine((data) => {
        if (data.clockIn && data.clockOut) {
            return data.clockOut > data.clockIn;
        }
        return true;
    }, {
        message: getLocalizedMessage(messages.clockOutBeforeClockIn, lang),
        path: ["clockOut"],
    });
};
exports.updateAttendanceSchema = updateAttendanceSchema;
// Special schema for clock time updates only
const updateClockTimeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        clockIn: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidClockIn, lang),
            }),
        })
            .optional(),
        clockOut: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidClockOut, lang),
            }),
        })
            .optional(),
    })
        .refine((data) => {
        // Either clockIn or clockOut must be provided
        return data.clockIn !== undefined || data.clockOut !== undefined;
    }, {
        message: getLocalizedMessage(messages.clockTimeRequired, lang),
    })
        .refine((data) => {
        if (data.clockIn && data.clockOut) {
            return data.clockOut > data.clockIn;
        }
        return true;
    }, {
        message: getLocalizedMessage(messages.clockOutBeforeClockIn, lang),
        path: ["clockOut"],
    });
};
exports.updateClockTimeSchema = updateClockTimeSchema;
//# sourceMappingURL=attendance.validation.js.map