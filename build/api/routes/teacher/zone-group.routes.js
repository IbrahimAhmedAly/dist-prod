"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const zone_group_controller_1 = require("@/api/controllers/teacher/zone-group.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const zone_group_validation_1 = require("@/api/validators/teacher/zone-group.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(zone_group_controller_1.ZoneGroupController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(zone_group_validation_1.createZoneGroupSchema), controller.createZoneGroup);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(zone_group_validation_1.updateZoneGroupSchema), controller.updateZoneGroup);
// Delete route
router.delete("/:id", controller.deleteZoneGroup);
// Get all route
router.get("/", controller.getZoneGroups);
// Get by ID route
router.get("/:id", controller.getZoneGroupById);
exports.default = router;
//# sourceMappingURL=zone-group.routes.js.map