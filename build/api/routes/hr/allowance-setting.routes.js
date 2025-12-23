"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const allowance_setting_controller_1 = require("@/api/controllers/hr/allowance-setting.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const allowance_setting_validation_1 = require("@/api/validators/hr/allowance-setting.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(allowance_setting_controller_1.AllowanceSettingController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(allowance_setting_validation_1.createAllowanceSettingSchema), controller.createAllowanceSetting);
router.put("/:id", (0, validateRequest_1.validateRequest)(allowance_setting_validation_1.updateAllowanceSettingSchema), controller.updateAllowanceSetting);
router.delete("/:id", controller.deleteAllowanceSetting);
router.get("/:id", controller.getAllowanceSettingById);
router.get("/", controller.getAllAllowanceSettings);
exports.default = router;
//# sourceMappingURL=allowance-setting.routes.js.map