"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const allowance_leave_rules_controller_1 = require("@/api/controllers/hr/allowance-leave-rules.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const allowance_leave_rules_validation_1 = require("@/api/validators/hr/allowance-leave-rules.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(allowance_leave_rules_controller_1.AllowanceLeaveRulesController);
router.use(validateLanguage_1.validateLanguage);
// Get all allowance leave rules
router.get("/", controller.getAllowanceLeaveRules);
// Update allowance leave rules
router.put("/", (0, validateRequest_1.validateRequest)(allowance_leave_rules_validation_1.updateAllowanceLeaveRulesSchema), controller.updateAllowanceLeaveRules);
exports.default = router;
//# sourceMappingURL=allowance-leave-rules.routes.js.map