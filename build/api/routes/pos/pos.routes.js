"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const pos_controller_1 = require("@/api/controllers/pos/pos.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const pos_validation_1 = require("@/api/validators/pos/pos.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(pos_controller_1.POSController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(pos_validation_1.createPOSSchema), controller.createPOS);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(pos_validation_1.updatePOSBodySchema), controller.updatePOS);
// Delete route
router.delete("/:id", controller.deletePOS);
// Get all route
router.get("/", controller.getAllPOS);
// Get by ID route
router.get("/:id", controller.getPOSById);
router.get("/:id/employees", controller.getPOSEmployees);
exports.default = router;
//# sourceMappingURL=pos.routes.js.map