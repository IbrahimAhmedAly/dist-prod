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
exports.EntertainmentCategoryController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let EntertainmentCategoryController = class EntertainmentCategoryController {
    constructor(categoryService) {
        this.categoryService = categoryService;
        this.createCategory = async (req, res) => {
            try {
                const categoryId = await this.categoryService.createCategory(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, { id: categoryId }, messages_1.messages.entertainmentCategories.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentCategories.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateCategory = async (req, res) => {
            try {
                await this.categoryService.updateCategory(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentCategories.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentCategories.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteCategory = async (req, res) => {
            try {
                await this.categoryService.deleteCategory(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentCategories.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentCategories.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getCategoryById = async (req, res) => {
            try {
                const category = await this.categoryService.getCategoryById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, category, messages_1.messages.entertainmentCategories.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentCategories.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllCategories = async (req, res) => {
            try {
                const result = await this.categoryService.getAllCategories({
                    page: req.query.page ? Number(req.query.page) : undefined,
                    limit: req.query.limit ? Number(req.query.limit) : undefined,
                    search: req.query.search,
                    isActive: req.query.isActive === "true"
                        ? true
                        : req.query.isActive === "false"
                            ? false
                            : undefined,
                    languageId: req.query.languageId,
                });
                success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.entertainmentCategories.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentCategories.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.EntertainmentCategoryController = EntertainmentCategoryController;
exports.EntertainmentCategoryController = EntertainmentCategoryController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IEntertainmentCategoryService")),
    __metadata("design:paramtypes", [Object])
], EntertainmentCategoryController);
//# sourceMappingURL=entertainment-category.controller.js.map