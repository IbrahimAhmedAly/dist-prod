"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// File: @/api/routes/pos-effective-user.routes.ts
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const pos_effective_user_controller_1 = require("@/api/controllers/pos/pos-effective-user.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const pos_effective_user_validation_1 = require("@/api/validators/pos/pos-effective-user.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(pos_effective_user_controller_1.POSEffectiveUserController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(pos_effective_user_validation_1.createPOSEffectiveUserSchema), controller.createEffectiveUser);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(pos_effective_user_validation_1.effectiveUserParamsSchema, "params"), (0, validateRequest_1.validateRequest)(pos_effective_user_validation_1.updatePOSEffectiveUserBodySchema), controller.updateEffectiveUser);
// Delete route
router.delete("/:id", (0, validateRequest_1.validateRequest)(pos_effective_user_validation_1.effectiveUserParamsSchema, "params"), controller.deleteEffectiveUser);
// Get by ID route
router.get("/:id", (0, validateRequest_1.validateRequest)(pos_effective_user_validation_1.effectiveUserParamsSchema, "params"), controller.getEffectiveUserById);
// Get all route
router.get("/", (0, validateRequest_1.validateRequest)(pos_effective_user_validation_1.effectiveUserListQuerySchema, "query"), controller.getAllEffectiveUsers);
exports.default = router;
//# sourceMappingURL=pos-effective-user.routes.js.map