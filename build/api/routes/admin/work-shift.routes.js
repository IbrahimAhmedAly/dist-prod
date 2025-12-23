"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const work_shift_controller_1 = require("@/api/controllers/admin/work-shift.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const work_shift_validator_1 = require("@/api/validators/admin/work-shift.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(work_shift_controller_1.WorkShiftController);
router.post("/", (0, validateRequest_1.validateRequest)(work_shift_validator_1.createWorkShiftSchema), controller.createWorkShift);
router.put("/:id", (0, validateRequest_1.validateRequest)(work_shift_validator_1.updateWorkShiftSchema), controller.updateWorkShift);
router.delete("/:id", controller.deleteWorkShift);
router.get("/", controller.getWorkShifts);
exports.default = router;
//# sourceMappingURL=work-shift.routes.js.map