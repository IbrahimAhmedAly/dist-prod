"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const booking_controller_1 = require("@/api/controllers/client/booking.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const booking_friend_validator_1 = require("@/api/validators/client/booking-friend.validator");
const booking_schedule_validator_1 = require("@/api/validators/client/booking-schedule.validator");
const booking_reservation_validator_1 = require("@/api/validators/client/booking-reservation.validator");
const router = (0, express_1.Router)();
// Apply middleware
router.use(validateLanguage_1.validateLanguage);
router.use(authenticate_middleware_1.authenticate);
const controller = tsyringe_1.container.resolve(booking_controller_1.BookingController);
router.post("/", 
//   validateRequest(createBookingSchema), // TODO: Uncomment this line
controller.createBooking);
router.post("/invite-friend", (0, validateRequest_1.validateRequest)(booking_friend_validator_1.inviteFriendSchema), controller.inviteFriend);
router.post("/generate-schedule", (0, validateRequest_1.validateRequest)(booking_schedule_validator_1.generateScheduleSchema), controller.generateSchedule);
router.post("/confirm-schedule", (0, validateRequest_1.validateRequest)(booking_reservation_validator_1.confirmScheduleReservationSchema), controller.confirmScheduleReservation);
exports.default = router;
//# sourceMappingURL=booking.routes.js.map