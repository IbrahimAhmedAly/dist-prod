"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const entertainment_category_controller_1 = require("@/api/controllers/program/entertainment-category.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const entertainment_category_validator_1 = require("@/api/validators/program/entertainment-category.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(entertainment_category_controller_1.EntertainmentCategoryController);
router.post("/", (0, validateRequest_1.validateRequest)(entertainment_category_validator_1.createEntertainmentCategorySchema), controller.createCategory);
router.put("/:id", (0, validateRequest_1.validateRequest)(entertainment_category_validator_1.updateEntertainmentCategorySchema), controller.updateCategory);
router.delete("/:id", controller.deleteCategory);
router.get("/:id", controller.getCategoryById);
router.get("/", (0, validateRequest_1.validateRequest)(entertainment_category_validator_1.categoryListQuerySchema), controller.getAllCategories);
exports.default = router;
//# sourceMappingURL=entertainment-category.routes.js.map