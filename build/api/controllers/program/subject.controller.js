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
exports.SubjectController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let SubjectController = class SubjectController {
    constructor(subjectService) {
        this.subjectService = subjectService;
        this.createSubject = async (req, res) => {
            try {
                await this.subjectService.createSubject(req.body);
                // Send success message without entity data
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.subjects.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.subjects.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateSubject = async (req, res) => {
            try {
                await this.subjectService.updateSubject(req.params.id, req.body);
                // Send success message without entity data
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.subjects.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.subjects.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteSubject = async (req, res) => {
            try {
                await this.subjectService.deleteSubject(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.subjects.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.subjects.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getSubjectById = async (req, res) => {
            try {
                const subject = await this.subjectService.getSubjectById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, subject, messages_1.messages.subjects.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.subjects.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllSubjects = async (req, res) => {
            try {
                // Directly pass the query parameters without validation
                // Convert string values to the appropriate types
                const subjects = await this.subjectService.getAllSubjects({
                    page: req.query.page ? Number(req.query.page) : undefined,
                    limit: req.query.limit ? Number(req.query.limit) : undefined,
                    search: req.query.search,
                    educationType: req.query.educationType,
                    languageId: req.query.languageId,
                });
                success_interceptor_1.SuccessInterceptor.send(res, subjects, messages_1.messages.subjects.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.subjects.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.SubjectController = SubjectController;
exports.SubjectController = SubjectController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ISubjectService")),
    __metadata("design:paramtypes", [Object])
], SubjectController);
//# sourceMappingURL=subject.controller.js.map