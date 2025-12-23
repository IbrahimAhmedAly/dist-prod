"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const program_controller_1 = require("@/api/controllers/program/program.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const program_validator_1 = require("@/api/validators/program/program.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(program_controller_1.ProgramController);
router.post("/", (0, validateRequest_1.validateRequest)(program_validator_1.createProgramSchema), controller.createProgram);
router.put("/:id", (0, validateRequest_1.validateRequest)(program_validator_1.updateProgramSchema), controller.updateProgram);
router.delete("/:id", controller.deleteProgram);
router.get("/:id", controller.getProgramById);
router.get("/", (0, validateRequest_1.validateRequest)(program_validator_1.programListQuerySchema), controller.getAllPrograms);
router.get("/subjects/all", (0, validateRequest_1.validateRequest)(program_validator_1.programSubjectsQuerySchema), controller.getProgramSubjects);
exports.default = router;
//# sourceMappingURL=program.routes.js.map