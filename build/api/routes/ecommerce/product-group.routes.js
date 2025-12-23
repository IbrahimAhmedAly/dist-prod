"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const product_group_controller_1 = require("@/api/controllers/ecommerce/product-group.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const product_group_validation_1 = require("@/api/validators/ecommerce/product-group.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(product_group_controller_1.ProductGroupController);
router.use(validateLanguage_1.validateLanguage);
router.post("/assign", (0, validateRequest_1.validateRequest)(product_group_validation_1.assignProductSchema), controller.assignProduct);
router.post("/remove", (0, validateRequest_1.validateRequest)(product_group_validation_1.removeAssignmentSchema), controller.removeAssignment);
router.get("/", controller.getGroupProducts);
router.get("/:id", controller.getGroupProductDetails);
exports.default = router;
//# sourceMappingURL=product-group.routes.js.map