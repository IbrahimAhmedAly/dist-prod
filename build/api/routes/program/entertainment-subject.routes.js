"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const entertainment_subject_controller_1 = require("@/api/controllers/program/entertainment-subject.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const entertainment_subject_validator_1 = require("@/api/validators/program/entertainment-subject.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(entertainment_subject_controller_1.EntertainmentSubjectController);
router.post("/", (0, validateRequest_1.validateRequest)(entertainment_subject_validator_1.createEntertainmentSubjectSchema), controller.createEntertainmentSubject);
router.put("/:id", (0, validateRequest_1.validateRequest)(entertainment_subject_validator_1.updateEntertainmentSubjectSchema), controller.updateEntertainmentSubject);
router.delete("/:id", controller.deleteEntertainmentSubject);
router.get("/:id", controller.getEntertainmentSubjectById);
router.get("/", (0, validateRequest_1.validateRequest)(entertainment_subject_validator_1.entertainmentSubjectListQuerySchema), controller.getAllEntertainmentSubjects);
router.get("/select/list", (0, validateRequest_1.validateRequest)(entertainment_subject_validator_1.filterSubjectsQuerySchema), controller.getSimpleSubjectsList);
exports.default = router;
//# sourceMappingURL=entertainment-subject.routes.js.map