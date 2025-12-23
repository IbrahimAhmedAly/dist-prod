"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const influencer_program_controller_1 = require("@/api/controllers/crm/influencer-program.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const Influencer_program_validation_1 = require("@/api/validators/crm/Influencer-program.validation");
const router = (0, express_1.Router)();
const influencerProgramsController = tsyringe_1.container.resolve(influencer_program_controller_1.InfluencerProgramsController);
router.use(validateLanguage_1.validateLanguage);
// Influencer Program routes
router.get("/", influencerProgramsController.getInfluencerPrograms);
router.get("/:id", influencerProgramsController.getInfluencerProgramById);
router.post("/", (0, validateRequest_1.validateRequest)(Influencer_program_validation_1.createInfluencerProgramSchema), influencerProgramsController.createInfluencerProgram);
router.put("/:id", (0, validateRequest_1.validateRequest)(Influencer_program_validation_1.updateInfluencerProgramSchema), influencerProgramsController.updateInfluencerProgram);
router.delete("/:id", influencerProgramsController.deleteInfluencerProgram);
exports.default = router;
//# sourceMappingURL=influencer-program.routes.js.map