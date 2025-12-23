"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const complaint_controller_1 = require("@/api/controllers/crm/complaint.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const complaint_validation_1 = require("@/api/validators/crm/complaint.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(complaint_controller_1.ComplaintsController);
router.use(validateLanguage_1.validateLanguage);
// Complaint CRUD routes
router.get("/", controller.getComplaints);
router.get("/:id", controller.getComplaintById);
router.post("/", (0, validateRequest_1.validateRequest)(complaint_validation_1.createComplaintSchema), controller.createComplaint);
router.put("/:id", (0, validateRequest_1.validateRequest)(complaint_validation_1.updateComplaintSchema), controller.updateComplaint);
router.delete("/:id", controller.deleteComplaint);
exports.default = router;
//# sourceMappingURL=complaint.routes.js.map