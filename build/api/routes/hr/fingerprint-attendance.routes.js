"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const multer_1 = __importDefault(require("multer"));
const fingerprint_attendance_controller_1 = require("@/api/controllers/hr/fingerprint-attendance.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const fingerprint_attendance_validation_1 = require("@/api/validators/hr/fingerprint-attendance.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(fingerprint_attendance_controller_1.FingerprintAttendanceController);
// Configure multer for file uploads
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        // Accept only Excel files
        if (file.mimetype === "application/vnd.ms-excel" ||
            file.mimetype ===
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
            cb(null, true);
        }
        else {
            cb(new Error("Only Excel files are allowed"));
        }
    },
});
router.use(validateLanguage_1.validateLanguage);
// Upload and process fingerprint attendance data
router.post("/upload", upload.single("file"), (0, validateRequest_1.validateRequest)(fingerprint_attendance_validation_1.uploadAttendanceSchema), controller.uploadAndProcess);
// Get a specific report
router.get("/:id", controller.getReport);
// List all reports
router.get("/", controller.listReports);
exports.default = router;
//# sourceMappingURL=fingerprint-attendance.routes.js.map