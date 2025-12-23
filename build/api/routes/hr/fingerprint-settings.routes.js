"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const fingerprint_settings_controller_1 = require("@/api/controllers/hr/fingerprint-settings.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const fingerprint_settings_validation_1 = require("@/api/validators/hr/fingerprint-settings.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(fingerprint_settings_controller_1.FingerprintSettingsController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getSettings);
router.patch("/:id", (0, validateRequest_1.validateRequest)(fingerprint_settings_validation_1.updateFingerprintSettingsSchema), controller.updateSettings);
exports.default = router;
//# sourceMappingURL=fingerprint-settings.routes.js.map