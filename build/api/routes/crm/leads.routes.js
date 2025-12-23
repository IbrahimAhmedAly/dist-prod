"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const leads_controller_1 = require("@/api/controllers/crm/leads.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const leads_validation_1 = require("@/api/validators/crm/leads.validation");
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(leads_controller_1.LeadsController);
// Status update validation schema
const updateStatusSchema = (lang = "en") => {
    return zod_1.z.object({
        status: zod_1.z.nativeEnum(client_1.LeadStatus, {
            errorMap: () => ({
                message: lang === "ar" ? "حالة غير صالحة" : "Invalid status",
            }),
        }),
    });
};
router.use(validateLanguage_1.validateLanguage);
// Lead CRUD routes
router.get("/", controller.getLeads);
router.get("/:id", controller.getLeadById);
router.post("/", (0, validateRequest_1.validateRequest)(leads_validation_1.createLeadSchema), controller.createLead);
router.put("/:id", (0, validateRequest_1.validateRequest)(leads_validation_1.updateLeadSchema), controller.updateLead);
router.delete("/:id", controller.deleteLead);
// Status management route
router.patch("/:id/status", (0, validateRequest_1.validateRequest)(updateStatusSchema), controller.updateLeadStatus);
exports.default = router;
//# sourceMappingURL=leads.routes.js.map