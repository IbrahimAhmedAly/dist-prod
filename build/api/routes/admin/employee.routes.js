"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const employee_controller_1 = require("@/api/controllers/admin/employee.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const employee_validator_1 = require("@/api/validators/admin/employee.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(employee_controller_1.EmployeeController);
router.post("/", (0, validateRequest_1.validateRequest)(() => employee_validator_1.createEmployeeSchema), controller.createEmployee);
router.put("/:id", (0, validateRequest_1.validateRequest)(employee_validator_1.updateEmployeeSchema), controller.updateEmployee);
router.delete("/:id", controller.deleteEmployee);
router.get("/:id", controller.getEmployeeById);
router.get("/", controller.getAllEmployees);
router.get("/select/list", (0, validateRequest_1.validateRequest)(employee_validator_1.employeeListQuerySchema), controller.getFilteredEmployees);
exports.default = router;
//# sourceMappingURL=employee.routes.js.map