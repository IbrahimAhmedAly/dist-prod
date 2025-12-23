"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const campaigns_controller_1 = require("@/api/controllers/crm/campaigns.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const campaigns_validation_1 = require("@/api/validators/crm/campaigns.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(campaigns_controller_1.CampaignsController);
router.use(validateLanguage_1.validateLanguage);
// Campaign CRUD routes
router.get("/", controller.getCampaigns);
router.get("/:id", controller.getCampaignById);
router.post("/", (0, validateRequest_1.validateRequest)(campaigns_validation_1.createCampaignSchema), controller.createCampaign);
router.put("/:id", (0, validateRequest_1.validateRequest)(campaigns_validation_1.updateCampaignSchema), controller.updateCampaign);
router.delete("/:id", controller.deleteCampaign);
exports.default = router;
//# sourceMappingURL=campaigns.routes.js.map