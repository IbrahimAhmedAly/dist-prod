"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const teacher_reservation_controller_1 = require("@/api/controllers/client/teacher-reservation.controller");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(teacher_reservation_controller_1.TeacherReservationController);
// Apply authentication middleware to all routes
router.use(authenticate_middleware_1.authenticate);
/**
 * @route   GET /api/v1/client/teacher/reservations
 * @desc    Get all reservations for the logged-in teacher
 * @access  Private (Teacher only)
 */
router.get("/reservations", controller.getReservations);
/**
 * @route   GET /api/v1/client/teacher/reservation-schedule
 * @desc    Get weekly schedule for the logged-in teacher
 * @query   date - Optional date in YYYY-MM-DD format (defaults to current week)
 * @access  Private (Teacher only)
 */
router.get("/reservation-schedule", controller.getWeekSchedule);
exports.default = router;
//# sourceMappingURL=teacher.routes.js.map