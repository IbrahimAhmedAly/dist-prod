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
exports.GalleryController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let GalleryController = class GalleryController {
    constructor(galleryService) {
        this.galleryService = galleryService;
        this.createGallery = async (req, res) => {
            try {
                const gallery = await this.galleryService.createGallery(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, gallery, messages_1.messages.gallery.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.gallery.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateGallery = async (req, res) => {
            try {
                const gallery = await this.galleryService.updateGallery(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, gallery, messages_1.messages.gallery.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.gallery.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteGallery = async (req, res) => {
            try {
                await this.galleryService.deleteGallery(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.gallery.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.gallery.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getGalleries = async (req, res) => {
            try {
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const result = await this.galleryService.getGalleries(page, limit);
                // Map the pagination result to match PaginationParams
                const paginationParams = {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total, // Map total to totalItems
                    totalPages: result.totalPages,
                };
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, paginationParams, messages_1.messages.gallery.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.gallery.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getGalleryById = async (req, res) => {
            try {
                const gallery = await this.galleryService.getGalleryById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, gallery, messages_1.messages.gallery.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.gallery.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.GalleryController = GalleryController;
exports.GalleryController = GalleryController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IGalleryService")),
    __metadata("design:paramtypes", [Object])
], GalleryController);
//# sourceMappingURL=gallery.controller.js.map