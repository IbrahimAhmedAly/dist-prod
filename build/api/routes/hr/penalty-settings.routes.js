"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const penalty_settings_controller_1 = require("@/api/controllers/hr/penalty-settings.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const penalty_settings_validation_1 = require("@/api/validators/hr/penalty-settings.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(penalty_settings_controller_1.PenaltySettingsController);
router.use(validateLanguage_1.validateLanguage);
// Get all penalty settings
router.get("/", controller.getPenaltySettings);
// Update penalty settings
router.put("/", (0, validateRequest_1.validateRequest)(penalty_settings_validation_1.updatePenaltySettingsSchema), controller.updatePenaltySettings);
exports.default = router;
//# sourceMappingURL=penalty-settings.routes.js.map