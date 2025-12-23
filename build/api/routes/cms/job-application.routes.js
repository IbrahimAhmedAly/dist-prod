"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const job_application_controller_1 = require("@/api/controllers/cms/job-application.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const job_application_validator_1 = require("@/api/validators/cms/job-application.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(job_application_controller_1.JobApplicationController);
router.post("/", (0, validateRequest_1.validateRequest)(job_application_validator_1.createJobApplicationSchema), controller.createJobApplication);
router.put("/:id", (0, validateRequest_1.validateRequest)(job_application_validator_1.updateJobApplicationSchema), controller.updateJobApplication);
router.delete("/:id", controller.deleteJobApplication);
router.get("/", controller.getJobApplications);
router.get("/:id", controller.getJobApplicationById);
exports.default = router;
//# sourceMappingURL=job-application.routes.js.map