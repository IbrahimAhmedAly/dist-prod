"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const custody_type_controller_1 = require("@/api/controllers/hr/custody-type.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const custody_type_validation_1 = require("@/api/validators/hr/custody-type.validation");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(custody_type_controller_1.CustodyTypeController);
router.use(validateLanguage_1.validateLanguage);
router.use(authenticate_middleware_1.authenticate);
router.get("/", controller.getCustodyTypes);
router.get("/:id", controller.getCustodyTypeById);
router.post("/", (0, validateRequest_1.validateRequest)(custody_type_validation_1.createCustodyTypeSchema), controller.createCustodyType);
router.put("/:id", (0, validateRequest_1.validateRequest)(custody_type_validation_1.updateCustodyTypeSchema), controller.updateCustodyType);
// Delete a custody type
router.delete("/:id", controller.deleteCustodyType);
exports.default = router;
//# sourceMappingURL=custody-type.routes.js.map