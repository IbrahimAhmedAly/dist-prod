"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const assigned_areas_controller_1 = require("@/api/controllers/operation/assigned-areas.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const assigned_areas_validation_1 = require("@/api/validators/operation/assigned-areas.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(assigned_areas_controller_1.AssignedAreasController);
router.use(validateLanguage_1.validateLanguage);
// Assigned Area CRUD routes
router.get("/", controller.getAssignedAreas);
router.get("/:id", controller.getAssignedAreaById);
router.post("/", (0, validateRequest_1.validateRequest)(assigned_areas_validation_1.createAssignedAreaSchema), controller.createAssignedArea);
router.put("/:id", (0, validateRequest_1.validateRequest)(assigned_areas_validation_1.updateAssignedAreaSchema), controller.updateAssignedArea);
router.delete("/:id", controller.deleteAssignedArea);
exports.default = router;
//# sourceMappingURL=assigned-areas.routes.js.map