"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const deal_controller_1 = require("@/api/controllers/crm/deal.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const deal_validation_1 = require("@/api/validators/crm/deal.validation");
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(deal_controller_1.DealsController);
// Status update validation schema
const updateStatusSchema = (lang = "en") => {
    return zod_1.z.object({
        status: zod_1.z.nativeEnum(client_1.DealStatus, {
            errorMap: () => ({
                message: lang === "ar" ? "حالة غير صالحة" : "Invalid status",
            }),
        }),
    });
};
// Employee assignment validation schema
const assignEmployeeSchema = (lang = "en") => {
    return zod_1.z.object({
        assignedEmployeeId: zod_1.z
            .string()
            .uuid({
            message: lang === "ar" ? "معرف الموظف غير صالح" : "Invalid employee ID",
        })
            .optional()
            .nullable(),
    });
};
router.use(validateLanguage_1.validateLanguage);
// Deal CRUD routes
router.get("/", controller.getDeals);
router.get("/:id", controller.getDealById);
router.post("/", (0, validateRequest_1.validateRequest)(deal_validation_1.createDealSchema), controller.createDeal);
router.put("/:id", (0, validateRequest_1.validateRequest)(deal_validation_1.updateDealSchema), controller.updateDeal);
router.delete("/:id", controller.deleteDeal);
// Status management route
router.patch("/:id/status", (0, validateRequest_1.validateRequest)(updateStatusSchema), controller.updateDealStatus);
// Employee assignment route
router.patch("/:id/assign", (0, validateRequest_1.validateRequest)(assignEmployeeSchema), controller.assignEmployee);
// Employee-specific deals route
router.get("/employee/:employeeId", controller.getEmployeeDeals);
exports.default = router;
//# sourceMappingURL=deal.routes.js.map