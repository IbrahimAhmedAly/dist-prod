"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const supervisor_type_controller_1 = require("@/api/controllers/program/supervisor-type.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const supervisor_type_validation_1 = require("@/api/validators/program/supervisor-type.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(supervisor_type_controller_1.SupervisorTypeController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(supervisor_type_validation_1.createSupervisorTypeSchema), controller.createSupervisorType);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(supervisor_type_validation_1.supervisorTypeParamsSchema, "params"), (0, validateRequest_1.validateRequest)(supervisor_type_validation_1.updateSupervisorTypeSchema), controller.updateSupervisorType);
// Get by ID route
router.get("/:id", (0, validateRequest_1.validateRequest)(supervisor_type_validation_1.supervisorTypeParamsSchema, "params"), controller.getSupervisorTypeById);
// Get all route
router.get("/", (0, validateRequest_1.validateRequest)(supervisor_type_validation_1.supervisorTypeListQuerySchema, "query"), controller.getAllSupervisorTypes);
exports.default = router;
//# sourceMappingURL=supervisor-type.routes.js.map