"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const entertainment_program_controller_1 = require("@/api/controllers/program/entertainment-program.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const entertainment_program_validator_1 = require("@/api/validators/program/entertainment-program.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(entertainment_program_controller_1.EntertainmentProgramController);
router.post("/", 
// validateRequest(createEntertainmentProgramSchema), // TODO Hanlde this
controller.createProgram);
router.post("/assign-subject", controller.assignSubjectToSlot);
router.put("/:id", (0, validateRequest_1.validateRequest)(entertainment_program_validator_1.updateEntertainmentProgramSchema), controller.updateProgram);
router.delete("/:id", controller.deleteProgram);
router.get("/:id", controller.getProgramById);
router.get("/", (0, validateRequest_1.validateRequest)(entertainment_program_validator_1.programListQuerySchema), controller.getAllPrograms);
router.get("/program-break/:id", controller.getProgramBreakDetails);
router.get("/program-tables/:id", controller.getProgramTables);
exports.default = router;
//# sourceMappingURL=entertainment-program.routes.js.map