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
exports.JobApplicationController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let JobApplicationController = class JobApplicationController {
    constructor(jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
        this.createJobApplication = async (req, res) => {
            try {
                const jobApplication = await this.jobApplicationService.createJobApplication(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, jobApplication, messages_1.messages.jobApplication.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobApplication.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateJobApplication = async (req, res) => {
            try {
                const jobApplication = await this.jobApplicationService.updateJobApplication(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, jobApplication, messages_1.messages.jobApplication.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobApplication.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteJobApplication = async (req, res) => {
            try {
                await this.jobApplicationService.deleteJobApplication(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.jobApplication.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobApplication.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getJobApplications = async (req, res) => {
            try {
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const result = await this.jobApplicationService.getJobApplications(page, limit);
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.jobApplication.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobApplication.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getJobApplicationById = async (req, res) => {
            try {
                const jobApplication = await this.jobApplicationService.getJobApplicationById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, jobApplication, messages_1.messages.jobApplication.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobApplication.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.JobApplicationController = JobApplicationController;
exports.JobApplicationController = JobApplicationController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IJobApplicationService")),
    __metadata("design:paramtypes", [Object])
], JobApplicationController);
//# sourceMappingURL=job-application.controller.js.map