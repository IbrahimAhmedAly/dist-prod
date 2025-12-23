"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const role_controller_1 = require("@/api/controllers/admin/role.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const role_validator_1 = require("@/api/validators/admin/role.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(role_controller_1.RoleController);
router.post("/", (0, validateRequest_1.validateRequest)(role_validator_1.createRoleSchema), controller.createRole);
router.put("/:id", (0, validateRequest_1.validateRequest)(role_validator_1.updateRoleSchema), controller.updateRole);
router.delete("/:id", controller.deleteRole);
router.get("/", controller.getRoles);
router.get("/:id/permissions", controller.getRolePermissions);
exports.default = router;
//# sourceMappingURL=role.routes.js.map