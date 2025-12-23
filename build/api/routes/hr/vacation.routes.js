"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const vacation_controller_1 = require("@/api/controllers/hr/vacation.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const vacation_validation_1 = require("@/api/validators/hr/vacation.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(vacation_controller_1.VacationController);
router.use(validateLanguage_1.validateLanguage);
// Get all vacations with optional filtering
router.get("/", controller.getVacations);
// Get vacation by ID
router.get("/:id", controller.getVacationById);
// Create a new vacation
router.post("/", (0, validateRequest_1.validateRequest)(vacation_validation_1.createVacationSchema), controller.createVacation);
// Update an existing vacation
router.put("/:id", (0, validateRequest_1.validateRequest)(vacation_validation_1.updateVacationSchema), controller.updateVacation);
// Delete a vacation
router.delete("/:id", controller.deleteVacation);
exports.default = router;
//# sourceMappingURL=vacation.routes.js.map