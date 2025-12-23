"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const salary_settings_controller_1 = require("@/api/controllers/hr/salary-settings.controller");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(salary_settings_controller_1.HRSalarySettingsController);
router.use(validateLanguage_1.validateLanguage);
router.put("/", controller.updateHRSalarySettings);
router.get("/", controller.getHRSalarySettings);
exports.default = router;
//# sourceMappingURL=salary-settings.routes.js.map