"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const admin_user_controller_1 = require("@/api/controllers/admin/admin-user.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const admin_user_validation_1 = require("@/api/validators/admin/admin-user.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(admin_user_controller_1.AdminUserController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(admin_user_validation_1.createAdminUserSchema), controller.createAdminUser);
router.put("/:id", (0, validateRequest_1.validateRequest)(admin_user_validation_1.updateAdminUserSchema), controller.updateAdminUser);
router.delete("/:id", controller.deleteAdminUser);
router.get("/", controller.getAdminUsers);
router.get("/:id", controller.getAdminUserById);
exports.default = router;
//# sourceMappingURL=admin-user.routes.js.map