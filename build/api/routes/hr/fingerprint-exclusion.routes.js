"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const fingerprint_exclusion_controller_1 = require("@/api/controllers/hr/fingerprint-exclusion.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const fingerprint_exclusion_validation_1 = require("@/api/validators/hr/fingerprint-exclusion.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(fingerprint_exclusion_controller_1.FingerprintExclusionController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(fingerprint_exclusion_validation_1.createFingerprintExclusionSchema), controller.createExclusion);
router.put("/", (0, validateRequest_1.validateRequest)(fingerprint_exclusion_validation_1.updateFingerprintExclusionSchema), controller.updateBranchExclusions);
router.delete("/:id", controller.deleteExclusion);
router.delete("/branch/:branchId", controller.deleteBranchExclusions);
router.get("/", controller.getAllExclusions);
// router.get("/:id", controller.getExclusionDetails);
exports.default = router;
//# sourceMappingURL=fingerprint-exclusion.routes.js.map