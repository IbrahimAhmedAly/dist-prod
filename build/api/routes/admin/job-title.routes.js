"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const job_title_controller_1 = require("@/api/controllers/admin/job-title.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const job_title_validator_1 = require("@/api/validators/admin/job-title.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(job_title_controller_1.JobTitleController);
router.post("/", (0, validateRequest_1.validateRequest)(job_title_validator_1.createJobTitleSchema), controller.createJobTitle);
router.put("/:id", (0, validateRequest_1.validateRequest)(job_title_validator_1.updateJobTitleSchema), controller.updateJobTitle);
router.delete("/:id", controller.deleteJobTitle);
router.get("/", controller.getJobTitles);
exports.default = router;
//# sourceMappingURL=job-title.routes.js.map