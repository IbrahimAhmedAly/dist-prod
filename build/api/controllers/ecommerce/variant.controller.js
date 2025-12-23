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
exports.VariantController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
let VariantController = class VariantController {
    constructor(variantService) {
        this.variantService = variantService;
        this.createVariant = async (req, res) => {
            try {
                await this.variantService.createVariant(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.variants.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.variants.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateVariant = async (req, res) => {
            try {
                await this.variantService.updateVariant(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.variants.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.variants.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteVariant = async (req, res) => {
            try {
                await this.variantService.deleteVariant(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.variants.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.variants.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getVariants = async (req, res) => {
            try {
                const page = req.query.page ? Number(req.query.page) : 1;
                const limit = req.query.limit ? Number(req.query.limit) : 10;
                const result = await this.variantService.getAllVariants(page, limit);
                const paginationParams = pagination_interceptor_1.PaginationInterceptor.calculatePagination(result.total, result.page, result.limit);
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, paginationParams, messages_1.messages.variants.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.variants.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getVariantById = async (req, res) => {
            try {
                const variant = await this.variantService.getVariantById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, variant, messages_1.messages.variants.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.variants.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getVariantsByCategory = async (req, res) => {
            try {
                const variants = await this.variantService.getVariantsByCategory(req.params.categoryId);
                success_interceptor_1.SuccessInterceptor.send(res, variants, messages_1.messages.variants.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.variants.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.VariantController = VariantController;
exports.VariantController = VariantController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IVariantService")),
    __metadata("design:paramtypes", [Object])
], VariantController);
//# sourceMappingURL=variant.controller.js.map