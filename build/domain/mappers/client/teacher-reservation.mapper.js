"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherReservationMapper = void 0;
class TeacherReservationMapper {
    static toDto(reservation) {
        // Map semester
        const semester = {
            name: reservation.semester.nameEn, // Using English name as default
            startDate: reservation.semester.startDate,
            endDate: reservation.semester.endDate,
        };
        // Calculate status based on semester end date
        const now = new Date();
        const status = new Date(reservation.semester.endDate) < now ? "Ended" : "On-going";
        // Map students
        const students = reservation.students.map((s) => ({
            id: s.student.id,
            name: s.student.studentName,
        }));
        // Map subjects from booking subjects
        const subjects = reservation.booking.bookingSubjects.map((bookingSubject) => ({
            subjectId: bookingSubject.subject.id,
            subjectName: bookingSubject.subject.name,
            numberOfClasses: bookingSubject.numberOfClasses,
            pricePerClass: Number(bookingSubject.pricePerClass),
            totalPrice: Number(bookingSubject.subTotal),
        }));
        // Calculate grand total
        const grandTotal = subjects.reduce((sum, subject) => sum + subject.totalPrice, 0);
        return {
            reservationId: reservation.id,
            semester,
            status,
            students,
            subjects,
            grandTotal,
        };
    }
    static toDtoArray(reservations) {
        return reservations.map((reservation) => this.toDto(reservation));
    }
}
exports.TeacherReservationMapper = TeacherReservationMapper;
//# sourceMappingURL=teacher-reservation.mapper.js.map