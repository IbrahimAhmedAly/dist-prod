"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const appraisal_controller_1 = require("@/api/controllers/hr/appraisal.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const appraisal_validation_1 = require("@/api/validators/hr/appraisal.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(appraisal_controller_1.AppraisalController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getAppraisals);
router.get("/:id", controller.getAppraisalById);
router.post("/", (0, validateRequest_1.validateRequest)(appraisal_validation_1.createAppraisalSchema), controller.createAppraisal);
router.put("/:id", (0, validateRequest_1.validateRequest)(appraisal_validation_1.updateAppraisalSchema), controller.updateAppraisal);
router.delete("/:id", controller.deleteAppraisal);
exports.default = router;
//# sourceMappingURL=appraisal.routes.js.map