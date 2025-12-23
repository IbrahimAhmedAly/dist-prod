"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const terms_conditions_controller_1 = require("@/api/controllers/cms/terms-conditions.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const terms_conditions_validator_1 = require("@/api/validators/cms/terms-conditions.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(terms_conditions_controller_1.TermsConditionsController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getTermsConditions);
router.post("/", (0, validateRequest_1.validateRequest)(terms_conditions_validator_1.termsConditionsSchema), controller.saveOrUpdate);
exports.default = router;
//# sourceMappingURL=terms-conditions.routes.js.map