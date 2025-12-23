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
exports.BookingController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const controller_wrappers_1 = require("@/api/middlewares/controller-wrappers");
const messages_1 = require("@/utils/i18n/messages");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
let BookingController = class BookingController {
    constructor(bookingService) {
        this.bookingService = bookingService;
        this.createBooking = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            console.log("req.user.id", req.user.id);
            const result = await this.bookingService.createBooking(req.user.userId, req.body);
            success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.booking.created, 201);
        }, messages_1.messages.booking.errors.createFailed);
        this.inviteFriend = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const result = await this.bookingService.inviteFriend(req.user.userId, req.body);
            success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.booking.friendInvited, 201);
        }, messages_1.messages.booking.errors.inviteFriendFailed);
        this.generateSchedule = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const result = await this.bookingService.generateSchedule(req.user.userId, req.body);
            if (result.success) {
                // Check if it's single or multiple schedules response
                if ("schedule" in result) {
                    // Single schedule response
                    success_interceptor_1.SuccessInterceptor.send(res, result, "Schedule generated successfully", 200);
                }
                else {
                    // Multiple schedules response
                    success_interceptor_1.SuccessInterceptor.send(res, result, "Schedule generated with alternative option", 200);
                }
            }
            else {
                // Return error with appropriate status code
                const statusCode = this.getStatusCodeForError(result.error.code);
                error_interceptor_1.ErrorInterceptor.send(res, result.error.message, statusCode, result.error);
            }
        }, "Failed to generate schedule");
        this.confirmScheduleReservation = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const result = await this.bookingService.confirmScheduleReservation(req.user.userId, req.body);
            success_interceptor_1.SuccessInterceptor.send(res, result, result.message, 201);
        }, "Failed to confirm schedule reservation");
    }
    getStatusCodeForError(errorCode) {
        const statusMap = {
            BOOKING_NOT_FOUND: 404,
            UNAUTHORIZED: 403,
            INVALID_BOOKING_TYPE: 400,
            INVALID_EDUCATION_TYPE: 400,
            NO_STUDENTS: 400,
            MISSING_ZONE: 400,
            ZONE_MISMATCH: 400,
            NO_SUBJECTS: 400,
            NO_TEACHER_AVAILABLE: 404,
            INSUFFICIENT_AVAILABILITY: 400,
            INSUFFICIENT_SLOTS: 400,
            INTERNAL_ERROR: 500,
        };
        return statusMap[errorCode] || 500;
    }
};
exports.BookingController = BookingController;
exports.BookingController = BookingController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IBookingService")),
    __metadata("design:paramtypes", [Object])
], BookingController);
//# sourceMappingURL=booking.controller.js.map