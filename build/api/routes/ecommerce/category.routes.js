"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const category_controller_1 = require("@/api/controllers/ecommerce/category.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const category_validation_1 = require("@/api/validators/ecommerce/category.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(category_controller_1.CategoryController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(category_validation_1.createCategorySchema), controller.createCategory);
router.put("/:id", (0, validateRequest_1.validateRequest)(category_validation_1.updateCategorySchema), controller.updateCategory);
router.delete("/:id", controller.deleteCategory);
router.get("/", controller.getCategories);
router.get("/:id", controller.getCategoryById);
exports.default = router;
//# sourceMappingURL=category.routes.js.map