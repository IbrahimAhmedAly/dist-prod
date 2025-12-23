"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const booking_controller_1 = require("@/api/controllers/booking/booking.controller");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(booking_controller_1.BookingController);
// Get all bookings with optional filters
router.get("/", controller.getAllBookings);
router.get("/reservations/schedule/:reservationId", controller.getReservationSchedule);
// Delete booking by ID
router.delete("/:id", controller.deleteBooking);
router.get("/get-recommended-teachers/:bookingId", controller.findTeachersWithAvailability);
router.post("/entertainment-booking", authenticate_middleware_1.authenticate, controller.createEntertainmentBooking);
router.post("/add-to-cart", authenticate_middleware_1.authenticate, controller.addToCart);
router.delete("/cart/items/:cartItemId", authenticate_middleware_1.authenticate, controller.removeFromCart);
router.get("/cart", authenticate_middleware_1.authenticate, controller.getCart);
router.post("/payment", authenticate_middleware_1.authenticate, controller.processCartPayment);
// router.get("/success", controller.handlePaymentSuccess);
// router.get("/failure", controller.handlePaymentFailure);
router.get("/entertainment-bookings/all", controller.getEntertainmentBookings);
router.get("/branches/entertainment", controller.getBranchesWithEntertainmentHalls);
router.post("/create/program/entertainment", controller.createProgram);
// router.get(
//   "/branches/:branchId/entertainment-programs",
//   controller.getBranchEntertainmentPrograms
// );
exports.default = router;
//# sourceMappingURL=booking.routes.js.map