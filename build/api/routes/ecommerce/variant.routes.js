"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const variant_controller_1 = require("@/api/controllers/ecommerce/variant.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const variant_validation_1 = require("@/api/validators/ecommerce/variant.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(variant_controller_1.VariantController);
router.post("/", (0, validateRequest_1.validateRequest)(variant_validation_1.createVariantSchema), controller.createVariant);
router.put("/:id", (0, validateRequest_1.validateRequest)(variant_validation_1.updateVariantSchema), controller.updateVariant);
router.delete("/:id", controller.deleteVariant);
router.get("/", controller.getVariants);
router.get("/:id", controller.getVariantById);
router.get("/category/:categoryId", controller.getVariantsByCategory);
exports.default = router;
//# sourceMappingURL=variant.routes.js.map