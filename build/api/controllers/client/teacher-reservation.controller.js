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
exports.TeacherReservationController = void 0;
const tsyringe_1 = require("tsyringe");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
let TeacherReservationController = class TeacherReservationController {
    constructor(teacherReservationService) {
        this.teacherReservationService = teacherReservationService;
        /**
         * Get all reservations for the logged-in teacher
         */
        this.getReservations = async (req, res) => {
            var _a;
            try {
                // Get teacher ID from authenticated user
                const teacherId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
                if (!teacherId) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Unauthorized", 401);
                    return;
                }
                // Get pagination parameters from query
                const page = Number(req.query.page) || 1;
                const limit = Number(req.query.limit) || 10;
                // Fetch reservations
                const result = await this.teacherReservationService.getTeacherReservations(teacherId, page, limit);
                // Send paginated response
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, "Teacher reservations retrieved successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve teacher reservations", 500, undefined, error);
                }
            }
        };
        /**
         * Get weekly schedule for the logged-in teacher
         */
        this.getWeekSchedule = async (req, res) => {
            var _a;
            try {
                // Get teacher ID from authenticated user
                const teacherId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
                if (!teacherId) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Unauthorized", 401);
                    return;
                }
                // Get date parameter from query (optional)
                const date = req.query.date;
                // Fetch week schedule
                const result = await this.teacherReservationService.getTeacherWeekSchedule(teacherId, date);
                // Send success response
                success_interceptor_1.SuccessInterceptor.send(res, result, "Teacher schedule retrieved successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve teacher schedule", 500, undefined, error);
                }
            }
        };
    }
};
exports.TeacherReservationController = TeacherReservationController;
exports.TeacherReservationController = TeacherReservationController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ITeacherReservationService")),
    __metadata("design:paramtypes", [Object])
], TeacherReservationController);
//# sourceMappingURL=teacher-reservation.controller.js.map