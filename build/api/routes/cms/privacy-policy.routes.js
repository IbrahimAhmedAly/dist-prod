"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const privacy_policy_controller_1 = require("@/api/controllers/cms/privacy-policy.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const privacy_policy_validator_1 = require("@/api/validators/cms/privacy-policy.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(privacy_policy_controller_1.PrivacyPolicyController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getPrivacyPolicy);
router.post("/", (0, validateRequest_1.validateRequest)(privacy_policy_validator_1.privacyPolicySchema), controller.saveOrUpdate);
exports.default = router;
//# sourceMappingURL=privacy-policy.routes.js.map