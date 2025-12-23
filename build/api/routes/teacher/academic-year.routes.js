"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const academic_year_controller_1 = require("@/api/controllers/teacher/academic-year.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const academic_year_validation_1 = require("@/api/validators/teacher/academic-year.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(academic_year_controller_1.AcademicYearController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
// Create route
router.post("/", (0, validateRequest_1.validateRequest)(academic_year_validation_1.createAcademicYearSchema), controller.createAcademicYear);
// Update route
router.put("/:id", (0, validateRequest_1.validateRequest)(academic_year_validation_1.updateAcademicYearSchema), controller.updateAcademicYear);
// Delete route
router.delete("/:id", controller.deleteAcademicYear);
// Get all route
router.get("/", controller.getAcademicYears);
// Get by ID route
router.get("/:id", controller.getAcademicYearById);
// Start academic year
router.post("/:id/start", (0, validateRequest_1.validateRequest)(academic_year_validation_1.startAcademicYearSchema), controller.startAcademicYear);
// Finish academic year
router.post("/:id/finish", (0, validateRequest_1.validateRequest)(academic_year_validation_1.finishAcademicYearSchema), controller.finishAcademicYear);
exports.default = router;
//# sourceMappingURL=academic-year.routes.js.map