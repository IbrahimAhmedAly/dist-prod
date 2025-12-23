"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const app_configuration_controller_1 = require("@/api/controllers/admin/app-configuration.controller");
const router = (0, express_1.Router)();
const appConfigController = tsyringe_1.container.resolve(app_configuration_controller_1.AppConfigurationController);
router.get("/", appConfigController.getAppConfiguration);
router.put("/", appConfigController.updateAppConfiguration);
exports.default = router;
//# sourceMappingURL=app-configuration.routes.js.map