"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const ecommerce_controller_1 = require("@/api/controllers/client/ecommerce.controller");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const ecommerce_validator_1 = require("@/api/validators/client/ecommerce.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(ecommerce_controller_1.EcommerceController);
// router.use(authenticate);
router.use(validateLanguage_1.validateLanguage);
router.get("/categories", (0, validateRequest_1.validateRequest)(ecommerce_validator_1.getEcommerceCategoriesSchema, "query"), controller.getCategories);
router.get("/products", (0, validateRequest_1.validateRequest)(ecommerce_validator_1.getEcommerceProductsSchema, "query"), controller.getProducts);
exports.default = router;
//# sourceMappingURL=ecommerce.routes.js.map