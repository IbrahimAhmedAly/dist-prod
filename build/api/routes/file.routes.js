"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const file_controller_1 = require("@/api/controllers/file.controller");
const multer_1 = __importDefault(require("multer"));
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(file_controller_1.FileController);
// Ensure uploads directory exists
const uploadsDir = "uploads/";
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir, { recursive: true });
}
// Configure storage for different file types
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        cb(null, `${uniqueSuffix}${path_1.default.extname(file.originalname)}`);
    },
});
// Configure multer for images (5MB limit)
const imageUpload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        }
        else {
            cb(new Error("Only image files are allowed!"));
        }
    },
});
// Configure multer for videos (1GB limit)
const videoUpload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 1024 * 1024 * 1024, // 1GB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("video/")) {
            cb(null, true);
        }
        else {
            cb(new Error("Only video files are allowed!"));
        }
    },
});
// Configure multer for documents (50MB limit)
const documentUpload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50MB
    },
    fileFilter: (req, file, cb) => {
        const allowedDocumentTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "text/plain",
            "application/vnd.ms-excel",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "application/vnd.ms-powerpoint",
            "application/vnd.openxmlformats-officedocument.presentationml.presentation",
            "application/rtf",
            "text/csv",
        ];
        if (allowedDocumentTypes.includes(file.mimetype)) {
            cb(null, true);
        }
        else {
            cb(new Error("Only document files are allowed!"));
        }
    },
});
router.use(validateLanguage_1.validateLanguage);
// Image upload routes
router.post("/", imageUpload.single("file"), controller.uploadFile);
router.post("/multiple", imageUpload.array("files", 10), // Max 10 files
controller.uploadMultipleFiles);
// Video upload routes
router.post("/videos", videoUpload.single("video"), controller.uploadVideo);
router.post("/videos/multiple", videoUpload.array("videos", 3), // Max 3 videos
controller.uploadMultipleVideos);
// Document upload route
router.post("/documents", documentUpload.single("document"), controller.uploadDocument);
// File deletion route
router.delete("/:key", controller.deleteFile);
exports.default = router;
//# sourceMappingURL=file.routes.js.map