"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const blog_controller_1 = require("@/api/controllers/cms/blog.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const blog_validator_1 = require("@/api/validators/cms/blog.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(blog_controller_1.BlogController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(blog_validator_1.createBlogSchema), controller.createBlog);
router.put("/:id", (0, validateRequest_1.validateRequest)(blog_validator_1.updateBlogSchema), controller.updateBlog);
router.delete("/:id", controller.deleteBlog);
router.get("/", controller.getBlogs);
router.get("/:id", controller.getBlogById);
exports.default = router;
//# sourceMappingURL=blog.routes.js.map