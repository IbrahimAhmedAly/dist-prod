"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const email_campaigns_controller_1 = require("@/api/controllers/crm/email-campaigns.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const email_campaigns_validation_1 = require("@/api/validators/crm/email-campaigns.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(email_campaigns_controller_1.EmailCampaignsController);
router.use(validateLanguage_1.validateLanguage);
// Email Campaign CRUD routes
router.get("/", controller.getEmailCampaigns);
router.get("/:id", controller.getEmailCampaignById);
router.post("/", (0, validateRequest_1.validateRequest)(email_campaigns_validation_1.createEmailCampaignSchema), controller.createEmailCampaign);
router.put("/:id", (0, validateRequest_1.validateRequest)(email_campaigns_validation_1.updateEmailCampaignSchema), controller.updateEmailCampaign);
router.delete("/:id", controller.deleteEmailCampaign);
// Analytics update route (for webhook integration)
router.put("/:id/analytics", (0, validateRequest_1.validateRequest)(email_campaigns_validation_1.updateAnalyticsSchema), controller.updateCampaignAnalytics);
exports.default = router;
//# sourceMappingURL=email-campaigns.routes.js.map