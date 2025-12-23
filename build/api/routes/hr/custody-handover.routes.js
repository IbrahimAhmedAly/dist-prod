"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const custody_handover_controller_1 = require("@/api/controllers/hr/custody-handover.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const custody_handover_validation_1 = require("@/api/validators/hr/custody-handover.validation");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(custody_handover_controller_1.CustodyHandoverController);
router.use(validateLanguage_1.validateLanguage);
router.use(authenticate_middleware_1.authenticate);
router.get("/", controller.getHandovers);
router.post("/", (0, validateRequest_1.validateRequest)(custody_handover_validation_1.createCustodyHandoverSchema), controller.createHandover);
exports.default = router;
//# sourceMappingURL=custody-handover.routes.js.map