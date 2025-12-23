"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const organization_controller_1 = require("@/api/controllers/admin/organization.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const organization_validator_1 = require("@/api/validators/admin/organization.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(organization_controller_1.OrganizationController);
router.post("/", (0, validateRequest_1.validateRequest)(organization_validator_1.createOrganizationSchema), controller.createOrganization);
router.put("/:id", (0, validateRequest_1.validateRequest)(organization_validator_1.updateOrganizationSchema), controller.updateOrganization);
router.delete("/:id", controller.deleteOrganization);
router.get("/", controller.getOrganizations);
router.get("/:id", controller.getOrganization);
exports.default = router;
//# sourceMappingURL=organization.routes.js.map