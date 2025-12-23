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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherReservationService = void 0;
const tsyringe_1 = require("tsyringe");
const teacher_reservation_repository_1 = require("@/infrastructure/database/repositories/client/teacher-reservation.repository");
const teacher_reservation_mapper_1 = require("@/domain/mappers/client/teacher-reservation.mapper");
const teacher_schedule_mapper_1 = require("@/domain/mappers/client/teacher-schedule.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let TeacherReservationService = class TeacherReservationService {
    constructor(teacherReservationRepository) {
        this.teacherReservationRepository = teacherReservationRepository;
    }
    async getTeacherReservations(teacherId, page = 1, limit = 10) {
        try {
            const { items, total } = await this.teacherReservationRepository.findReservationsByTeacherId(teacherId, page, limit);
            const mappedItems = teacher_reservation_mapper_1.TeacherReservationMapper.toDtoArray(items);
            const totalPages = Math.ceil(total / limit);
            return {
                items: mappedItems,
                total,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                throw error;
            }
            throw ApplicationError_1.ApplicationError.Internal("Failed to retrieve teacher reservations");
        }
    }
    async getTeacherWeekSchedule(teacherId, date) {
        try {
            // Parse date if provided, otherwise use current date
            let requestedDate;
            if (date) {
                // Parse YYYY-MM-DD format
                requestedDate = new Date(date);
                if (isNaN(requestedDate.getTime())) {
                    throw ApplicationError_1.ApplicationError.BadRequest("Invalid date format. Use YYYY-MM-DD");
                }
            }
            else {
                requestedDate = new Date();
            }
            // Calculate week start (Sunday) and end (Saturday)
            const dayOfWeek = requestedDate.getDay();
            const weekStartDate = new Date(requestedDate);
            weekStartDate.setDate(requestedDate.getDate() - dayOfWeek);
            weekStartDate.setHours(0, 0, 0, 0);
            const weekEndDate = new Date(weekStartDate);
            weekEndDate.setDate(weekStartDate.getDate() + 6);
            weekEndDate.setHours(23, 59, 59, 999);
            // Get reservations that have semesters overlapping with the requested week
            const reservations = await this.teacherReservationRepository.findActiveReservationsWithClassesByTeacherId(teacherId, weekStartDate, weekEndDate);
            // Map to week schedule
            return teacher_schedule_mapper_1.TeacherScheduleMapper.toWeekScheduleDto(reservations, requestedDate);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                throw error;
            }
            throw ApplicationError_1.ApplicationError.Internal("Failed to retrieve teacher schedule");
        }
    }
};
exports.TeacherReservationService = TeacherReservationService;
exports.TeacherReservationService = TeacherReservationService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("TeacherReservationRepository")),
    __metadata("design:paramtypes", [teacher_reservation_repository_1.TeacherReservationRepository])
], TeacherReservationService);
//# sourceMappingURL=teacher-reservation.service.js.map