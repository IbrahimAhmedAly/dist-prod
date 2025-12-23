"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const zone_to_zone_group_controller_1 = require("@/api/controllers/teacher/zone-to-zone-group.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const zone_to_zone_group_validation_1 = require("@/api/validators/teacher/zone-to-zone-group.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(zone_to_zone_group_controller_1.ZoneToZoneGroupController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route - supports both single and bulk operations
router.post("/", (0, validateRequest_1.validateRequest)(zone_to_zone_group_validation_1.createZoneToZoneGroupSchema), controller.createZoneToZoneGroup);
// Update route - replaces all zones for a zone group
router.put("/:zoneGroupId", (0, validateRequest_1.validateRequest)(zone_to_zone_group_validation_1.updateZoneToZoneGroupSchema), controller.updateZoneToZoneGroup);
// Delete route - removes a specific mapping
router.delete("/:id", controller.deleteZoneToZoneGroup);
// Get all route - always returns UI-friendly grouped format
router.get("/", controller.getZoneToZoneGroups);
exports.default = router;
//# sourceMappingURL=zone-to-zone-group.routes.js.map