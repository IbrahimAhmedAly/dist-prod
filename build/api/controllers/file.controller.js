"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const aws_service_1 = require("@/domain/services/aws.service");
let FileController = class FileController {
    constructor(awsService) {
        this.awsService = awsService;
        this.uploadFile = async (req, res) => {
            try {
                if (!req.file) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.files.errors.noFile, 400);
                }
                const uploadedFile = await this.awsService.uploadFile(req.file, aws_service_1.FileType.IMAGE);
                success_interceptor_1.SuccessInterceptor.send(res, { uploadedFiles: [uploadedFile] }, messages_1.messages.files.uploaded, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.files.errors.uploadFailed, 500, undefined, error);
                }
            }
        };
        this.uploadDocument = async (req, res) => {
            try {
                if (!req.file) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.files.errors.noFile, 400);
                }
                const uploadedFile = await this.awsService.uploadFile(req.file, aws_service_1.FileType.DOCUMENT);
                success_interceptor_1.SuccessInterceptor.send(res, { uploadedFiles: [uploadedFile] }, "file uploaded successfully", 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "file upload failed", 500, undefined, error);
                }
            }
        };
        this.uploadVideo = async (req, res) => {
            try {
                if (!req.file) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.files.errors.noFile, 400);
                }
                const uploadedFile = await this.awsService.uploadVideo(req.file);
                success_interceptor_1.SuccessInterceptor.send(res, { uploadedFiles: [uploadedFile] }, messages_1.messages.files.videoUploaded, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.files.errors.videoUploadFailed, 500, undefined, error);
                }
            }
        };
        this.uploadMultipleFiles = async (req, res) => {
            try {
                if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.files.errors.noFile, 400);
                }
                const uploadPromises = req.files.map((file) => this.awsService.uploadFile(file, aws_service_1.FileType.IMAGE));
                const uploadedFiles = await Promise.all(uploadPromises);
                success_interceptor_1.SuccessInterceptor.send(res, { uploadedFiles }, messages_1.messages.files.uploaded, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.files.errors.uploadFailed, 500, undefined, error);
                }
            }
        };
        this.uploadMultipleVideos = async (req, res) => {
            try {
                if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.files.errors.noFile, 400);
                }
                const uploadPromises = req.files.map((file) => this.awsService.uploadVideo(file));
                const uploadedFiles = await Promise.all(uploadPromises);
                success_interceptor_1.SuccessInterceptor.send(res, { uploadedFiles }, messages_1.messages.files.videoUploaded, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.files.errors.videoUploadFailed, 500, undefined, error);
                }
            }
        };
        this.deleteFile = async (req, res) => {
            try {
                await this.awsService.deleteFile(req.params.key);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.files.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.files.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.FileController = FileController;
exports.FileController = FileController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IAWSService")),
    __metadata("design:paramtypes", [Object])
], FileController);
//# sourceMappingURL=file.controller.js.map