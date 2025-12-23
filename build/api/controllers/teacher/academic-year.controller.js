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
exports.AcademicYearController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let AcademicYearController = class AcademicYearController {
    constructor(academicYearService) {
        this.academicYearService = academicYearService;
        this.createAcademicYear = async (req, res) => {
            try {
                await this.academicYearService.createAcademicYear(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.academicYearMessages.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateAcademicYear = async (req, res) => {
            try {
                await this.academicYearService.updateAcademicYear(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.academicYearMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteAcademicYear = async (req, res) => {
            try {
                await this.academicYearService.deleteAcademicYear(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.academicYearMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getAcademicYears = async (req, res) => {
            try {
                // Extract pagination and filter parameters
                const { page = 1, limit = 10, search, orderBy, isActive, educationType, } = req.query;
                // Build filter object based on query parameters
                const filters = {};
                if (isActive !== undefined)
                    filters.isActive = isActive === "true";
                if (educationType)
                    filters.educationType = educationType;
                // Prepare params for repository
                const params = {
                    page: Number(page),
                    limit: Number(limit),
                    search: search,
                    searchFields: ["year"],
                    filters,
                    orderBy: orderBy ? JSON.parse(orderBy) : undefined,
                };
                const result = await this.academicYearService.getAllAcademicYears(params);
                // Use pagination interceptor to format the response
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.academicYearMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAcademicYearById = async (req, res) => {
            try {
                const academicYear = await this.academicYearService.getAcademicYearById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, academicYear, messages_1.messages.academicYearMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.startAcademicYear = async (req, res) => {
            try {
                await this.academicYearService.startAcademicYear(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.academicYearMessages.started);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.startFailed, 500, undefined, error);
                }
            }
        };
        this.finishAcademicYear = async (req, res) => {
            try {
                await this.academicYearService.finishAcademicYear(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.academicYearMessages.finished);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.academicYearMessages.errors.finishFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.AcademicYearController = AcademicYearController;
exports.AcademicYearController = AcademicYearController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IAcademicYearService")),
    __metadata("design:paramtypes", [Object])
], AcademicYearController);
//# sourceMappingURL=academic-year.controller.js.map