"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const loans_controller_1 = require("@/api/controllers/hr/loans.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const loans_validation_1 = require("@/api/validators/hr/loans.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(loans_controller_1.LoansController);
router.use(validateLanguage_1.validateLanguage);
// Loan routes
router.get("/", controller.getLoans);
router.get("/:id", controller.getLoanById);
router.post("/", (0, validateRequest_1.validateRequest)(loans_validation_1.createLoanSchema), controller.createLoan);
router.put("/:id", (0, validateRequest_1.validateRequest)(loans_validation_1.updateLoanSchema), controller.updateLoan);
router.delete("/:id", controller.deleteLoan);
// Installment route
router.patch("/installments/:id/pay", controller.markInstallmentAsPaid);
router.patch("/installments/:id/due-date", (0, validateRequest_1.validateRequest)(loans_validation_1.updateInstallmentDueDateSchema), controller.updateInstallmentDueDate);
exports.default = router;
//# sourceMappingURL=loans.routes.js.map