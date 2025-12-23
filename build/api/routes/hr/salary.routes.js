"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const salary_controller_1 = require("@/api/controllers/hr/salary.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const salary_validation_1 = require("@/api/validators/hr/salary.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(salary_controller_1.SalaryController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(salary_validation_1.createSalarySchema), controller.createSalary);
router.get("/:id", controller.getSalaryDetails);
router.get("/", controller.getAllSalaries);
router.post("/create-bulk-salary", controller.createSalariesForMonth);
exports.default = router;
//# sourceMappingURL=salary.routes.js.map