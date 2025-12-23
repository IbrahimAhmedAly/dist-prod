"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const branch_controller_1 = require("@/api/controllers/admin/branch.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const branch_validator_1 = require("@/api/validators/admin/branch.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(branch_controller_1.BranchController);
router.post("/", (0, validateRequest_1.validateRequest)(branch_validator_1.createBranchSchema), controller.createBranch);
router.put("/:id", (0, validateRequest_1.validateRequest)(branch_validator_1.updateBranchSchema), controller.updateBranch);
router.delete("/:id", controller.deleteBranch);
router.get("/", controller.getBranches);
// router.get(
//   "/organization/:organizationId",
//   controller.getBranchesByOrganization
// );
exports.default = router;
//# sourceMappingURL=branch.routes.js.map