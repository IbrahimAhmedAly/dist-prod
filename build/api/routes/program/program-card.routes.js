"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const program_card_controller_1 = require("@/api/controllers/program/program-card.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const program_card_validator_1 = require("@/api/validators/program/program-card.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(program_card_controller_1.ProgramCardController);
router.post("/", (0, validateRequest_1.validateRequest)(program_card_validator_1.createProgramCardSchema), controller.createProgramCard);
router.put("/:id", (0, validateRequest_1.validateRequest)(program_card_validator_1.updateProgramCardSchema), controller.updateProgramCard);
router.delete("/:id", controller.deleteProgramCard);
router.get("/:id", controller.getProgramCardById);
router.get("/", (0, validateRequest_1.validateRequest)(program_card_validator_1.programCardListQuerySchema), controller.getAllProgramCards);
exports.default = router;
//# sourceMappingURL=program-card.routes.js.map