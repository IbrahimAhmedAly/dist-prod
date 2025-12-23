"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("@/infrastructure/database/repositories/BaseRepository");
let BookingRepository = class BookingRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("booking");
    }
    async createBookingWithRelations(userId, data) {
        try {
            const result = await this.prisma.$transaction(async (prisma) => {
                var _a;
                // 1. Create the booking
                const booking = await prisma.booking.create({
                    data: {
                        userId,
                        bookingType: data.bookingType,
                        educationType: data.educationType,
                        programClassification: "programClassification" in data
                            ? data.programClassification
                            : undefined,
                        programId: "programId" in data ? data.programId : undefined,
                        grade: data.grade,
                        paymentStatus: "UNPAID",
                        totalAmount: data.totalAmount,
                        bookingDate: new Date(),
                        preferredStartDate: data.preferredStartDate
                            ? new Date(data.preferredStartDate)
                            : null, // NEW: Add preferredStartDate
                    },
                });
                // 2. Create booking students
                await Promise.all(data.studentIds.map((studentId) => prisma.bookingStudent.create({
                    data: {
                        bookingId: booking.id,
                        studentId,
                    },
                })));
                // 3. Create booking subjects with class preferences
                if ("subjects" in data && data.subjects) {
                    for (const subject of data.subjects) {
                        // Create booking subject
                        const bookingSubject = await prisma.bookingSubject.create({
                            data: {
                                bookingId: booking.id,
                                subjectId: subject.subjectId,
                                programId: subject.programId,
                                numberOfClasses: subject.numberOfClasses,
                                pricePerClass: subject.pricePerClass,
                                subTotal: subject.subTotal,
                                distributeClasses: (_a = subject.distributeClasses) !== null && _a !== void 0 ? _a : false,
                            },
                        });
                        // NEW: Create class preferences for this subject
                        await Promise.all(subject.classPreferences.map((preference) => prisma.bookingSubjectClassPreference.create({
                            data: {
                                bookingSubjectId: bookingSubject.id,
                                classNumber: preference.classNumber,
                                preferredDay: preference.preferredDay,
                                preferredStartTime: preference.preferredStartTime || null,
                            },
                        })));
                    }
                }
                return booking.id;
            });
            return result;
        }
        catch (error) {
            this.handleError("createBookingWithRelations", error);
        }
    }
    async inviteFriend(userId, data) {
        try {
            // Check if the booking exists and belongs to the user
            const booking = await this.prisma.booking.findFirst({
                where: {
                    id: data.bookingId,
                    userId: userId,
                },
            });
            if (!booking) {
                throw new Error("Booking not found or does not belong to this user");
            }
            // Check if the phone number belongs to a registered user
            const registeredUser = await this.prisma.user.findFirst({
                where: {
                    phoneNumber: data.phone,
                },
            });
            // Create the friend invitation
            const bookingFriend = await this.prisma.bookingFriend.create({
                data: {
                    bookingId: data.bookingId,
                    invitedByUserId: userId,
                    name: data.name,
                    civilId: data.civilId,
                    grade: data.grade,
                    phone: data.phone,
                    registeredUserId: registeredUser === null || registeredUser === void 0 ? void 0 : registeredUser.id,
                },
            });
            return bookingFriend;
        }
        catch (error) {
            this.handleError("inviteFriend", error);
        }
    }
    async hasInvitedFriendForBooking(userId, bookingId) {
        try {
            const count = await this.prisma.bookingFriend.count({
                where: {
                    bookingId: bookingId,
                    invitedByUserId: userId,
                },
            });
            return count > 0;
        }
        catch (error) {
            this.handleError("hasInvitedFriendForBooking", error);
        }
    }
    // Methods to fetch booking details to generate education schedule
    async findBookingWithDetails(bookingId) {
        try {
            return await this.prisma.booking.findUnique({
                where: { id: bookingId },
                include: {
                    bookingStudents: {
                        include: {
                            student: {
                                include: {
                                    zone: true,
                                },
                            },
                        },
                    },
                    bookingSubjects: {
                        include: {
                            subject: {
                                include: {
                                    SubjectTranslation: {
                                        select: {
                                            languageId: true,
                                            name: true,
                                        },
                                    },
                                },
                            },
                            classPreferences: {
                                orderBy: {
                                    classNumber: "asc",
                                },
                            },
                        },
                    },
                },
            });
        }
        catch (error) {
            this.handleError("findBookingWithDetails", error);
        }
    }
    // In BookingRepository (booking.repository.ts)
    async findTeachersByZoneAndSubjects(studentZoneId, subjectIds, grade, bookingDate) {
        try {
            // Step 1: Find ZoneAssignmentGroups that contain the student's zone
            const zoneAssignments = await this.prisma.zoneToZoneGroup.findMany({
                where: {
                    zoneId: studentZoneId,
                },
                select: {
                    assignmentGroupId: true,
                },
            });
            const assignmentGroupIds = zoneAssignments.map((za) => za.assignmentGroupId);
            if (assignmentGroupIds.length === 0) {
                return [];
            }
            // Step 2: Find teachers assigned to these zone groups
            const teachersInZone = await this.prisma.teacherZone.findMany({
                where: {
                    zoneAssignmentGroupId: {
                        in: assignmentGroupIds,
                    },
                },
                select: {
                    teacherId: true,
                },
            });
            const teacherIds = [...new Set(teachersInZone.map((tz) => tz.teacherId))];
            if (teacherIds.length === 0) {
                return [];
            }
            // Step 3: Filter teachers who have ALL required subjects for the grade
            const teachers = await this.prisma.teacher.findMany({
                where: {
                    id: {
                        in: teacherIds,
                    },
                    isActive: true,
                    grades: {
                        has: grade,
                    },
                },
                include: {
                    teacherSubjectGrades: {
                        where: {
                            grade: grade,
                        },
                        include: {
                            subject: {
                                include: {
                                    SubjectTranslation: {
                                        select: {
                                            languageId: true,
                                            name: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                    // UPDATED: Filter availability by active semester
                    teacherAvailability: {
                        where: {
                            semester: {
                                startDate: {
                                    lte: bookingDate, // Semester started before/on booking date
                                },
                                endDate: {
                                    gte: bookingDate, // Semester ends after/on booking date
                                },
                            },
                        },
                        include: {
                            semester: true,
                        },
                    },
                },
            });
            // Filter teachers who have ALL required subjects
            const qualifiedTeachers = teachers.filter((teacher) => {
                const teacherSubjectIds = teacher.teacherSubjectGrades.map((tsg) => tsg.subjectId);
                return subjectIds.every((subjectId) => teacherSubjectIds.includes(subjectId));
            });
            return qualifiedTeachers;
        }
        catch (error) {
            this.handleError("findTeachersByZoneAndSubjects", error);
        }
    }
    // End Methods to fetch booking details to generate education schedule
    // ####### Start Create Schedule Reservation Repository Methods #######
    async createEducationScheduleReservation(data) {
        try {
            const result = await this.prisma.$transaction(async (prisma) => {
                // 1. Create the reservation
                const reservation = await prisma.educationScheduleReservation.create({
                    data: {
                        bookingId: data.bookingId,
                        semesterId: data.semesterId,
                        teacherId: data.teacherId,
                    },
                });
                // 2. Create reservation students
                await Promise.all(data.studentIds.map((studentId) => prisma.educationScheduleReservationStudent.create({
                    data: {
                        reservationId: reservation.id,
                        studentId,
                    },
                })));
                // 3. Create reservation classes
                await Promise.all(data.schedule.map((classItem) => prisma.educationScheduleReservationClass.create({
                    data: {
                        reservationId: reservation.id,
                        subjectId: classItem.subjectId,
                        teacherAvailabilityId: classItem.teacherAvailabilityId,
                        classNumber: classItem.classNumber,
                        totalClassesForSubject: classItem.totalClassesForSubject,
                        day: classItem.day,
                        startTime: classItem.startTime,
                        endTime: classItem.endTime,
                    },
                })));
                // 4. Update booking status to CONFIRMED
                await prisma.booking.update({
                    where: { id: data.bookingId },
                    data: {
                        bookingStatus: "CONFIRMED",
                    },
                });
                return reservation.id;
            });
            return result;
        }
        catch (error) {
            this.handleError("createEducationScheduleReservation", error);
        }
    }
    async findReservationByBookingId(bookingId) {
        try {
            return await this.prisma.educationScheduleReservation.findUnique({
                where: { bookingId },
            });
        }
        catch (error) {
            this.handleError("findReservationByBookingId", error);
        }
    }
};
exports.BookingRepository = BookingRepository;
exports.BookingRepository = BookingRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], BookingRepository);
//# sourceMappingURL=booking.repository.js.map