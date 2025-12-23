"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const operation_departments_controller_1 = require("@/api/controllers/operation/operation-departments.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const operation_departments_validation_1 = require("@/api/validators/operation/operation-departments.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(operation_departments_controller_1.OperationDepartmentsController);
router.use(validateLanguage_1.validateLanguage);
// Operation Department CRUD routes
router.get("/", controller.getOperationDepartments);
router.get("/:id", controller.getOperationDepartmentById);
router.post("/", (0, validateRequest_1.validateRequest)(operation_departments_validation_1.createOperationDepartmentSchema), controller.createOperationDepartment);
router.put("/:id", (0, validateRequest_1.validateRequest)(operation_departments_validation_1.updateOperationDepartmentSchema), controller.updateOperationDepartment);
router.delete("/:id", controller.deleteOperationDepartment);
exports.default = router;
//# sourceMappingURL=operation-departments.routes.js.map