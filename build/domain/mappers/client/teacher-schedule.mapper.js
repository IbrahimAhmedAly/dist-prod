"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherScheduleMapper = void 0;
// Map day of week enum to index (0 = Sunday, 6 = Saturday)
const DAY_OF_WEEK_MAP = {
    SUN: 0,
    MON: 1,
    TUE: 2,
    WED: 3,
    THU: 4,
    FRI: 5,
    SAT: 6,
};
class TeacherScheduleMapper {
    /**
     * Get the Sunday of the week for a given date
     */
    static getWeekStartDate(date) {
        const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
        const diff = dayOfWeek; // Days from Sunday
        const sunday = new Date(date);
        sunday.setDate(date.getDate() - diff);
        sunday.setHours(0, 0, 0, 0);
        return sunday;
    }
    /**
     * Format date as YYYY-MM-DD
     */
    static formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
    /**
     * Get day of week name from date
     */
    static getDayOfWeekName(date) {
        const days = [
            "SUNDAY",
            "MONDAY",
            "TUESDAY",
            "WEDNESDAY",
            "THURSDAY",
            "FRIDAY",
            "SATURDAY",
        ];
        return days[date.getDay()];
    }
    /**
     * Map reservations to week schedule
     */
    static toWeekScheduleDto(reservations, startDate) {
        // Determine week start date (Sunday)
        const weekStart = startDate
            ? this.getWeekStartDate(startDate)
            : this.getWeekStartDate(new Date());
        // Calculate week end date (Saturday)
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        // Initialize schedule for all 7 days
        const schedule = [];
        for (let i = 0; i < 7; i++) {
            const currentDate = new Date(weekStart);
            currentDate.setDate(weekStart.getDate() + i);
            schedule.push({
                date: this.formatDate(currentDate),
                dayOfWeek: this.getDayOfWeekName(currentDate),
                classes: [],
            });
        }
        // Map classes to the correct days
        reservations.forEach((reservation) => {
            const studentNames = reservation.students.map((s) => s.student.studentName);
            const grade = reservation.booking.grade;
            reservation.classes.forEach((classItem) => {
                // Get the day index from the class day
                const dayIndex = DAY_OF_WEEK_MAP[classItem.day];
                if (dayIndex !== undefined) {
                    // Add class to the corresponding day
                    schedule[dayIndex].classes.push({
                        subjectName: classItem.subject.name,
                        studentNames,
                        grade,
                        startTime: classItem.startTime,
                        endTime: classItem.endTime,
                        classNumber: classItem.classNumber,
                        totalClassesForSubject: classItem.totalClassesForSubject,
                    });
                }
            });
        });
        // Sort classes by start time for each day
        schedule.forEach((day) => {
            day.classes.sort((a, b) => a.startTime.localeCompare(b.startTime));
        });
        return {
            weekStartDate: this.formatDate(weekStart),
            weekEndDate: this.formatDate(weekEnd),
            schedule,
        };
    }
}
exports.TeacherScheduleMapper = TeacherScheduleMapper;
//# sourceMappingURL=teacher-schedule.mapper.js.map