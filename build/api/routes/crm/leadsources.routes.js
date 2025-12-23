"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const leadsources_controller_1 = require("@/api/controllers/crm/leadsources.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const leadsources_validation_1 = require("@/api/validators/crm/leadsources.validation");
const router = (0, express_1.Router)();
const leadSourcesController = tsyringe_1.container.resolve(leadsources_controller_1.LeadSourcesController);
router.use(validateLanguage_1.validateLanguage);
// Lead Source routes
router.get("/", leadSourcesController.getLeadSources);
router.get("/:id", leadSourcesController.getLeadSourceById);
router.post("/", (0, validateRequest_1.validateRequest)(leadsources_validation_1.createLeadSourceSchema), leadSourcesController.createLeadSource);
router.put("/:id", (0, validateRequest_1.validateRequest)(leadsources_validation_1.updateLeadSourceSchema), leadSourcesController.updateLeadSource);
router.delete("/:id", leadSourcesController.deleteLeadSource);
exports.default = router;
//# sourceMappingURL=leadsources.routes.js.map