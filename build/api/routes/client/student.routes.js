"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const student_controller_1 = require("@/api/controllers/client/student.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const student_validator_1 = require("@/api/validators/client/student.validator");
const router = (0, express_1.Router)();
// Apply middleware
router.use(validateLanguage_1.validateLanguage);
router.use(authenticate_middleware_1.authenticate);
const controller = tsyringe_1.container.resolve(student_controller_1.StudentController);
// Create student endpoint
router.post("/", (0, validateRequest_1.validateRequest)(student_validator_1.createStudentSchema), controller.createStudent);
// Get all students for the authenticated user
router.get("/", controller.getStudents);
// Get student by ID (validates that the student belongs to the authenticated user)
router.get("/:id", controller.getStudentById);
exports.default = router;
//# sourceMappingURL=student.routes.js.map