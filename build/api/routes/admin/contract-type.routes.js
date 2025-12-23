"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const contract_type_controller_1 = require("@/api/controllers/admin/contract-type.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const contract_type_validator_1 = require("@/api/validators/admin/contract-type.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(contract_type_controller_1.ContractTypeController);
router.post("/", (0, validateRequest_1.validateRequest)(contract_type_validator_1.createContractTypeSchema), controller.createContractType);
router.put("/:id", (0, validateRequest_1.validateRequest)(contract_type_validator_1.updateContractTypeSchema), controller.updateContractType);
router.delete("/:id", controller.deleteContractType);
router.get("/", controller.getContractTypes);
exports.default = router;
//# sourceMappingURL=contract-type.routes.js.map