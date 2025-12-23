"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const allowance_controller_1 = require("@/api/controllers/hr/allowance.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const allowance_validation_1 = require("@/api/validators/hr/allowance.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(allowance_controller_1.AllowanceController);
router.use(validateLanguage_1.validateLanguage);
// Create allowance
router.post("/", (0, validateRequest_1.validateRequest)(allowance_validation_1.createAllowanceSchema), controller.createAllowance);
// Update allowance
router.put("/:id", (0, validateRequest_1.validateRequest)(allowance_validation_1.updateAllowanceSchema), controller.updateAllowance);
// Delete allowance (soft delete)
router.delete("/:id", controller.deleteAllowance);
// Get allowance by ID
router.get("/:id", controller.getAllowanceById);
// Get all allowances with pagination and filters
router.get("/", controller.getAllAllowances);
exports.default = router;
//# sourceMappingURL=allowance.routes.js.map