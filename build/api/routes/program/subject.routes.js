"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const subject_controller_1 = require("@/api/controllers/program/subject.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const subject_validator_1 = require("@/api/validators/program/subject.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(subject_controller_1.SubjectController);
router.post("/", (0, validateRequest_1.validateRequest)(subject_validator_1.createSubjectSchema), controller.createSubject);
router.put("/:id", (0, validateRequest_1.validateRequest)(subject_validator_1.updateSubjectSchema), controller.updateSubject);
router.delete("/:id", controller.deleteSubject);
router.get("/:id", controller.getSubjectById);
router.get("/", (0, validateRequest_1.validateRequest)(subject_validator_1.subjectListQuerySchema), controller.getAllSubjects);
exports.default = router;
//# sourceMappingURL=subject.routes.js.map