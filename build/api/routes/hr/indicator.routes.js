"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const indicator_controller_1 = require("@/api/controllers/hr/indicator.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const indicator_validation_1 = require("@/api/validators/hr/indicator.validation");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(indicator_controller_1.IndicatorController);
router.use(validateLanguage_1.validateLanguage);
router.use(authenticate_middleware_1.authenticate);
// Get all indicators with optional filtering
router.get("/", controller.getIndicators);
// Get indicator by ID
router.get("/:id", controller.getIndicatorById);
// Create a new indicator
router.post("/", (0, validateRequest_1.validateRequest)(indicator_validation_1.createIndicatorSchema), controller.createIndicator);
// Update an existing indicator
router.put("/:id", (0, validateRequest_1.validateRequest)(indicator_validation_1.updateIndicatorSchema), controller.updateIndicator);
// Delete an indicator
router.delete("/:id", controller.deleteIndicator);
exports.default = router;
//# sourceMappingURL=indicator.routes.js.map