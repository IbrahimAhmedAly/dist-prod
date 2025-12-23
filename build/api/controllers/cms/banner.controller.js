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
exports.BannerController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let BannerController = class BannerController {
    constructor(bannerService) {
        this.bannerService = bannerService;
        this.createBanner = async (req, res) => {
            try {
                const banners = await this.bannerService.createBanner(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, banners, messages_1.messages.banners.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.banners.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateBanner = async (req, res) => {
            try {
                const banners = await this.bannerService.updateBanner(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, banners, messages_1.messages.banners.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.banners.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteBanner = async (req, res) => {
            try {
                await this.bannerService.deleteBanner(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.banners.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.banners.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getBanners = async (req, res) => {
            try {
                const banners = await this.bannerService.getAllBanners();
                success_interceptor_1.SuccessInterceptor.send(res, banners, messages_1.messages.banners.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.banners.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getBannerById = async (req, res) => {
            try {
                const banner = await this.bannerService.getBannerById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, banner, messages_1.messages.banners.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.banners.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.BannerController = BannerController;
exports.BannerController = BannerController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IBannerService")),
    __metadata("design:paramtypes", [Object])
], BannerController);
//# sourceMappingURL=banner.controller.js.map