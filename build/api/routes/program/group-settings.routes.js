"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const group_settings_controller_1 = require("@/api/controllers/program/group-settings.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const group_settings_validation_1 = require("@/api/validators/program/group-settings.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(group_settings_controller_1.GroupSettingsController);
router.use(validateLanguage_1.validateLanguage);
// Education Group Settings Routes
router.post("/education", (0, validateRequest_1.validateRequest)(group_settings_validation_1.createEducationGroupSettingsSchema), controller.createEducationGroupSettings);
router.put("/education/:id", (0, validateRequest_1.validateRequest)(group_settings_validation_1.groupSettingsParamsSchema, "params"), (0, validateRequest_1.validateRequest)(group_settings_validation_1.updateEducationGroupSettingsSchema), controller.updateEducationGroupSettings);
router.get("/education/:id", (0, validateRequest_1.validateRequest)(group_settings_validation_1.groupSettingsParamsSchema, "params"), controller.getEducationGroupSettingsById);
router.get("/education", (0, validateRequest_1.validateRequest)(group_settings_validation_1.groupSettingsListQuerySchema, "query"), controller.getAllEducationGroupSettings);
// Entertainment Group Settings Routes
router.post("/entertainment", (0, validateRequest_1.validateRequest)(group_settings_validation_1.createEntertainmentGroupSettingsSchema), controller.createEntertainmentGroupSettings);
router.put("/entertainment/:id", (0, validateRequest_1.validateRequest)(group_settings_validation_1.groupSettingsParamsSchema, "params"), (0, validateRequest_1.validateRequest)(group_settings_validation_1.updateEntertainmentGroupSettingsSchema), controller.updateEntertainmentGroupSettings);
router.get("/entertainment/:id", (0, validateRequest_1.validateRequest)(group_settings_validation_1.groupSettingsParamsSchema, "params"), controller.getEntertainmentGroupSettingsById);
router.get("/entertainment", (0, validateRequest_1.validateRequest)(group_settings_validation_1.groupSettingsListQuerySchema, "query"), controller.getAllEntertainmentGroupSettings);
exports.default = router;
//# sourceMappingURL=group-settings.routes.js.map