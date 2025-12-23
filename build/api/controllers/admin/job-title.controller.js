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
exports.JobTitleController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let JobTitleController = class JobTitleController {
    constructor(jobTitleService) {
        this.jobTitleService = jobTitleService;
        this.createJobTitle = async (req, res) => {
            try {
                const jobTitle = await this.jobTitleService.createJobTitle(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, jobTitle, messages_1.messages.jobTitles.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobTitles.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateJobTitle = async (req, res) => {
            try {
                const jobTitle = await this.jobTitleService.updateJobTitle(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, jobTitle, messages_1.messages.jobTitles.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobTitles.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteJobTitle = async (req, res) => {
            try {
                await this.jobTitleService.deleteJobTitle(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.jobTitles.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobTitles.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getJobTitles = async (req, res) => {
            try {
                const jobTitles = await this.jobTitleService.getAllJobTitles();
                success_interceptor_1.SuccessInterceptor.send(res, jobTitles, messages_1.messages.jobTitles.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.jobTitles.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.JobTitleController = JobTitleController;
exports.JobTitleController = JobTitleController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IJobTitleService")),
    __metadata("design:paramtypes", [Object])
], JobTitleController);
//# sourceMappingURL=job-title.controller.js.map