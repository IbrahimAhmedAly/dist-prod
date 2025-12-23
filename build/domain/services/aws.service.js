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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AWSService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AWSService = exports.FileType = void 0;
// src/infrastructure/services/aws.service.ts
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const fs_1 = __importDefault(require("fs"));
const tsyringe_1 = require("tsyringe");
const http_status_1 = __importDefault(require("http-status"));
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const app_1 = require("@/config/app");
var FileType;
(function (FileType) {
    FileType["IMAGE"] = "image";
    FileType["VIDEO"] = "video";
    FileType["DOCUMENT"] = "document";
})(FileType || (exports.FileType = FileType = {}));
let AWSService = AWSService_1 = class AWSService {
    constructor() {
        if (!AWSService_1.instance) {
            this.region = app_1.config.aws.region;
            this.bucketName = app_1.config.aws.s3.bucketName;
            this.s3 = new aws_sdk_1.default.S3();
            aws_sdk_1.default.config.update({
                region: this.region,
                credentials: {
                    accessKeyId: app_1.config.aws.credentials.accessKeyId,
                    secretAccessKey: app_1.config.aws.credentials.secretAccessKey,
                },
            });
            AWSService_1.instance = this;
        }
        return AWSService_1.instance;
    }
    async uploadFile(file, fileType = FileType.IMAGE) {
        let fileStream;
        try {
            if (!(file === null || file === void 0 ? void 0 : file.path)) {
                throw new ApplicationError_1.ApplicationError("File path is required", http_status_1.default.BAD_REQUEST);
            }
            fileStream = fs_1.default.createReadStream(file.path);
            // Add file type prefix to organize files in S3
            let prefix = "images/";
            if (fileType === FileType.VIDEO) {
                prefix = "videos/";
            }
            else if (fileType === FileType.DOCUMENT) {
                prefix = "documents/";
            }
            const key = `${prefix}${Date.now()}-${file.filename}`;
            // Set up S3 upload parameters
            const uploadParams = {
                Bucket: this.bucketName,
                Body: fileStream,
                Key: key,
                ContentType: file.mimetype,
            };
            // For large files like videos, use multipart upload with high part size
            if (fileType === FileType.VIDEO) {
                const result = await this.s3
                    .upload(uploadParams, {
                    partSize: 10 * 1024 * 1024, // 10MB part size
                    queueSize: 4, // number of concurrent uploads
                })
                    .promise();
                // Clean up the temporary file
                fileStream.destroy();
                if (fs_1.default.existsSync(file.path)) {
                    await fs_1.default.promises.unlink(file.path);
                }
                return {
                    key: result.Key,
                    url: `https://${this.bucketName}.s3.${this.region}.amazonaws.com/${result.Key}`,
                    signedUrl: this.getSignedUrl(result.Key).signedUrl,
                    filename: file.filename,
                    originalname: file.originalname || file.filename,
                    fileType,
                };
            }
            else {
                // Standard upload for smaller files (images and documents)
                const result = await this.s3.upload(uploadParams).promise();
                // Clean up the temporary file
                fileStream.destroy();
                if (fs_1.default.existsSync(file.path)) {
                    await fs_1.default.promises.unlink(file.path);
                }
                return {
                    key: result.Key,
                    url: `https://${this.bucketName}.s3.${this.region}.amazonaws.com/${result.Key}`,
                    signedUrl: this.getSignedUrl(result.Key).signedUrl,
                    filename: file.filename,
                    originalname: file.originalname || file.filename,
                    fileType,
                };
            }
        }
        catch (error) {
            // Cleanup in case of error
            if (fileStream) {
                fileStream.destroy();
            }
            if ((file === null || file === void 0 ? void 0 : file.path) && fs_1.default.existsSync(file.path)) {
                await fs_1.default.promises.unlink(file.path).catch(() => { });
            }
            throw new ApplicationError_1.ApplicationError(`Error uploading ${fileType} to S3`, http_status_1.default.SERVICE_UNAVAILABLE);
        }
    }
    async uploadVideo(file) {
        return this.uploadFile(file, FileType.VIDEO);
    }
    getSignedUrl(fileKey, expiresIn = app_1.config.aws.s3.presignedUrlExpiration) {
        try {
            if (!fileKey) {
                throw new ApplicationError_1.ApplicationError("File key is required", http_status_1.default.BAD_REQUEST);
            }
            const params = {
                Bucket: this.bucketName,
                Key: fileKey,
                Expires: expiresIn,
            };
            return {
                signedUrl: this.s3.getSignedUrl("getObject", params),
            };
        }
        catch (error) {
            throw new ApplicationError_1.ApplicationError("Error generating URLs", http_status_1.default.SERVICE_UNAVAILABLE);
        }
    }
    getBatchSignedUrls(fileKeys, expiresIn = app_1.config.aws.s3.presignedUrlExpiration) {
        try {
            if (!Array.isArray(fileKeys)) {
                throw new ApplicationError_1.ApplicationError("fileKeys must be an array", http_status_1.default.BAD_REQUEST);
            }
            const urlMap = {};
            fileKeys.forEach((fileKey) => {
                if (fileKey) {
                    const params = {
                        Bucket: this.bucketName,
                        Key: fileKey,
                        Expires: expiresIn,
                    };
                    urlMap[fileKey] = this.s3.getSignedUrl("getObject", params);
                }
            });
            return urlMap;
        }
        catch (error) {
            throw new ApplicationError_1.ApplicationError("Error generating URLs", http_status_1.default.SERVICE_UNAVAILABLE);
        }
    }
    async deleteFile(fileKey) {
        try {
            const deleteParams = {
                Bucket: this.bucketName,
                Key: fileKey,
            };
            return await this.s3.deleteObject(deleteParams).promise();
        }
        catch (error) {
            throw new ApplicationError_1.ApplicationError("Error deleting file from S3", http_status_1.default.SERVICE_UNAVAILABLE);
        }
    }
};
exports.AWSService = AWSService;
AWSService.instance = null;
exports.AWSService = AWSService = AWSService_1 = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], AWSService);
const awsService = new AWSService();
Object.freeze(awsService);
exports.default = awsService;
//# sourceMappingURL=aws.service.js.map