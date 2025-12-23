"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const teacher_controller_1 = require("@/api/controllers/teacher/teacher.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const teacher_validation_1 = require("@/api/validators/teacher/teacher.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(teacher_controller_1.TeacherController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(teacher_validation_1.createTeacherSchema), controller.createTeacher);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(teacher_validation_1.updateTeacherSchema), controller.updateTeacher);
// Delete route
router.delete("/:id", controller.deleteTeacher);
// Get all route
router.get("/", controller.getTeachers);
// Get by ID route
router.get("/:id", controller.getTeacherById);
exports.default = router;
//# sourceMappingURL=teacher.routes.js.map