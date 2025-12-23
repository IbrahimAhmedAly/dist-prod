"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const product_controller_1 = require("@/api/controllers/ecommerce/product.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const product_validation_1 = require("@/api/validators/ecommerce/product.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(product_controller_1.ProductController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(product_validation_1.createProductSchema), controller.createProduct);
router.put("/:id", (0, validateRequest_1.validateRequest)(product_validation_1.updateProductSchema), controller.updateProduct);
router.delete("/:id", controller.deleteProduct);
router.get("/", controller.getProducts);
router.get("/:id", controller.getProductById);
exports.default = router;
//# sourceMappingURL=product.routes.js.map