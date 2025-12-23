"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmScheduleReservationSchema = void 0;
const zod_1 = require("zod");
const day_of_week_enum_1 = require("@/domain/enums/day-of-week.enum");
const scheduleClassSchema = zod_1.z.object({
    subjectId: zod_1.z.string().uuid("Invalid subject ID"),
    classNumber: zod_1.z.number().int().positive("Class number must be positive"),
    totalClassesForSubject: zod_1.z
        .number()
        .int()
        .positive("Total classes must be positive"),
    day: zod_1.z.nativeEnum(day_of_week_enum_1.DayOfWeek, {
        errorMap: () => ({ message: "Invalid day" }),
    }),
    startTime: zod_1.z
        .string()
        .regex(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:MM)"),
    endTime: zod_1.z
        .string()
        .regex(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:MM)"),
    teacherAvailabilityId: zod_1.z.string().uuid("Invalid teacher availability ID"),
});
exports.confirmScheduleReservationSchema = zod_1.z.object({
    bookingId: zod_1.z.string().uuid("Invalid booking ID"),
    semesterId: zod_1.z.string().uuid("Invalid semester ID"),
    teacherId: zod_1.z.string().uuid("Invalid teacher ID"),
    studentIds: zod_1.z
        .array(zod_1.z.string().uuid("Invalid student ID"))
        .min(1, "At least one student is required"),
    schedule: zod_1.z
        .array(scheduleClassSchema)
        .min(1, "Schedule must contain at least one class"),
});
//# sourceMappingURL=booking-reservation.validator.js.map