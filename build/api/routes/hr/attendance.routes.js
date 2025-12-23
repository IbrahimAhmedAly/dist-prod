"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const attendance_controller_1 = require("@/api/controllers/hr/attendance.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const attendance_validation_1 = require("@/api/validators/hr/attendance.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(attendance_controller_1.AttendanceController);
router.use(validateLanguage_1.validateLanguage);
// Get all attendances with optional filtering
router.get("/", controller.getAttendances);
// Get attendance by ID
router.get("/:id", controller.getAttendanceById);
// Create a new attendance record
router.post("/", (0, validateRequest_1.validateRequest)(attendance_validation_1.createAttendanceSchema), controller.createAttendance);
// Update an existing attendance record
router.put("/:id", (0, validateRequest_1.validateRequest)(attendance_validation_1.updateAttendanceSchema), controller.updateAttendance);
// Special endpoint just for updating clock times
router.patch("/:id/clock-time", (0, validateRequest_1.validateRequest)(attendance_validation_1.updateClockTimeSchema), controller.updateClockTime);
// Delete an attendance record
router.delete("/:id", controller.deleteAttendance);
exports.default = router;
//# sourceMappingURL=attendance.routes.js.map