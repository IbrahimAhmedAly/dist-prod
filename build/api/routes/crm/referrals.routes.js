"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const referrals_controller_1 = require("@/api/controllers/crm/referrals.controller");
const referraltypes_controller_1 = require("@/api/controllers/crm/referraltypes.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const referrals_validation_1 = require("@/api/validators/crm/referrals.validation");
const router = (0, express_1.Router)();
const referralsController = tsyringe_1.container.resolve(referrals_controller_1.ReferralsController);
const referralTypesController = tsyringe_1.container.resolve(referraltypes_controller_1.ReferralTypesController);
router.use(validateLanguage_1.validateLanguage);
// ============= REFERRAL TYPE ROUTES =============
router.get("/types", referralTypesController.getReferralTypes);
router.get("/types/:id", referralTypesController.getReferralTypeById);
router.post("/types", (0, validateRequest_1.validateRequest)(referrals_validation_1.createReferralTypeSchema), referralTypesController.createReferralType);
router.put("/types/:id", (0, validateRequest_1.validateRequest)(referrals_validation_1.updateReferralTypeSchema), referralTypesController.updateReferralType);
router.delete("/types/:id", referralTypesController.deleteReferralType);
// ============= REFERRAL ROUTES =============
router.get("/", referralsController.getReferrals);
router.get("/:id", referralsController.getReferralById);
router.post("/", (0, validateRequest_1.validateRequest)(referrals_validation_1.createReferralSchema), referralsController.createReferral);
router.put("/:id", (0, validateRequest_1.validateRequest)(referrals_validation_1.updateReferralSchema), referralsController.updateReferral);
router.delete("/:id", referralsController.deleteReferral);
// Special usage increment endpoint
router.patch("/:id/increment-usage", referralsController.incrementUsage);
exports.default = router;
//# sourceMappingURL=referrals.routes.js.map