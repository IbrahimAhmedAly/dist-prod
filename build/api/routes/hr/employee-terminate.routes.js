"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const employee_terminate_controller_1 = require("@/api/controllers/hr/employee-terminate.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const employee_terminate_validation_1 = require("@/api/validators/hr/employee-terminate.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(employee_terminate_controller_1.EmployeeTerminationController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(employee_terminate_validation_1.terminateEmployeeSchema), controller.terminateEmployee);
router.get("/", controller.getTerminatedEmployees);
router.delete("/:id", controller.deleteTermination);
// add route rehire
router.post("/rehire", (0, validateRequest_1.validateRequest)(employee_terminate_validation_1.rehireEmployeeSchema), controller.rehireEmployee);
exports.default = router;
//# sourceMappingURL=employee-terminate.routes.js.map