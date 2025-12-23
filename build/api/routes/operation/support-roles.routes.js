"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const support_roles_controller_1 = require("@/api/controllers/operation/support-roles.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const support_roles_validation_1 = require("@/api/validators/operation/support-roles.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(support_roles_controller_1.SupportRolesController);
router.use(validateLanguage_1.validateLanguage);
// Support Role CRUD routes
router.get("/", controller.getSupportRoles);
router.get("/:id", controller.getSupportRoleById);
router.post("/", (0, validateRequest_1.validateRequest)(support_roles_validation_1.createSupportRoleSchema), controller.createSupportRole);
router.put("/:id", (0, validateRequest_1.validateRequest)(support_roles_validation_1.updateSupportRoleSchema), controller.updateSupportRole);
router.delete("/:id", controller.deleteSupportRole);
exports.default = router;
//# sourceMappingURL=support-roles.routes.js.map