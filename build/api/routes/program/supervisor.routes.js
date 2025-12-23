"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const supervisor_controller_1 = require("@/api/controllers/program/supervisor.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const supervisor_validation_1 = require("@/api/validators/program/supervisor.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(supervisor_controller_1.SupervisorController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(supervisor_validation_1.createSupervisorSchema), controller.createSupervisor);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(supervisor_validation_1.supervisorParamsSchema, "params"), (0, validateRequest_1.validateRequest)(supervisor_validation_1.updateSupervisorSchema), controller.updateSupervisor);
// Get by ID route
router.get("/:id", (0, validateRequest_1.validateRequest)(supervisor_validation_1.supervisorParamsSchema, "params"), controller.getSupervisorById);
// Get all route
router.get("/", (0, validateRequest_1.validateRequest)(supervisor_validation_1.supervisorListQuerySchema, "query"), controller.getAllSupervisors);
exports.default = router;
//# sourceMappingURL=supervisor.routes.js.map