"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const department_controller_1 = require("@/api/controllers/admin/department.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const department_validator_1 = require("@/api/validators/admin/department.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(department_controller_1.DepartmentController);
router.post("/", (0, validateRequest_1.validateRequest)(department_validator_1.createDepartmentSchema), controller.createDepartment);
router.put("/:id", (0, validateRequest_1.validateRequest)(department_validator_1.updateDepartmentSchema), controller.updateDepartment);
router.delete("/:id", controller.deleteDepartment);
router.get("/", controller.getDepartments);
exports.default = router;
//# sourceMappingURL=department.routes.js.map