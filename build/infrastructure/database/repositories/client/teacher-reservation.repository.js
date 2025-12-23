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
exports.TeacherReservationRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let TeacherReservationRepository = class TeacherReservationRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("educationScheduleReservation");
    }
    async findReservationsByTeacherId(teacherId, page, limit) {
        try {
            const skip = (page - 1) * limit;
            const [items, total] = await Promise.all([
                this.prisma.educationScheduleReservation.findMany({
                    where: {
                        teacherId,
                    },
                    include: {
                        semester: {
                            select: {
                                nameEn: true,
                                nameAr: true,
                                startDate: true,
                                endDate: true,
                            },
                        },
                        students: {
                            include: {
                                student: {
                                    select: {
                                        id: true,
                                        studentName: true,
                                    },
                                },
                            },
                        },
                        booking: {
                            include: {
                                bookingSubjects: {
                                    include: {
                                        subject: {
                                            select: {
                                                id: true,
                                                name: true,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    skip,
                    take: limit,
                    orderBy: {
                        createdAt: "desc",
                    },
                }),
                this.prisma.educationScheduleReservation.count({
                    where: {
                        teacherId,
                    },
                }),
            ]);
            return {
                items,
                total,
            };
        }
        catch (error) {
            this.handleError("findReservationsByTeacherId", error);
        }
    }
    async findActiveReservationsWithClassesByTeacherId(teacherId, weekStartDate, weekEndDate) {
        try {
            const reservations = await this.prisma.educationScheduleReservation.findMany({
                where: {
                    teacherId,
                    // Filter for semesters that overlap with the requested week
                    semester: {
                        AND: [
                            {
                                startDate: {
                                    lte: weekEndDate, // Semester starts before or during the week
                                },
                            },
                            {
                                endDate: {
                                    gte: weekStartDate, // Semester ends after or during the week
                                },
                            },
                        ],
                    },
                },
                include: {
                    semester: {
                        select: {
                            startDate: true,
                            endDate: true,
                        },
                    },
                    students: {
                        include: {
                            student: {
                                select: {
                                    studentName: true,
                                },
                            },
                        },
                    },
                    booking: {
                        select: {
                            grade: true,
                        },
                    },
                    classes: {
                        include: {
                            subject: {
                                select: {
                                    name: true,
                                },
                            },
                        },
                    },
                },
            });
            return reservations;
        }
        catch (error) {
            this.handleError("findActiveReservationsWithClassesByTeacherId", error);
        }
    }
};
exports.TeacherReservationRepository = TeacherReservationRepository;
exports.TeacherReservationRepository = TeacherReservationRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], TeacherReservationRepository);
//# sourceMappingURL=teacher-reservation.repository.js.map