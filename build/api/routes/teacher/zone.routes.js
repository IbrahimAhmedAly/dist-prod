"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const zone_controller_1 = require("@/api/controllers/teacher/zone.controller");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(zone_controller_1.ZoneController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Get routes only
router.get("/", controller.getZones);
router.get("/:id", controller.getZoneById);
exports.default = router;
//# sourceMappingURL=zone.routes.js.map