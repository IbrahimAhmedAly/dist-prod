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
exports.EntertainmentSubjectController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let EntertainmentSubjectController = class EntertainmentSubjectController {
    constructor(entertainmentSubjectService) {
        this.entertainmentSubjectService = entertainmentSubjectService;
        this.createEntertainmentSubject = async (req, res) => {
            try {
                await this.entertainmentSubjectService.createEntertainmentSubject(req.body);
                // Send success message without entity data
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentSubjects.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentSubjects.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateEntertainmentSubject = async (req, res) => {
            try {
                await this.entertainmentSubjectService.updateEntertainmentSubject(req.params.id, req.body);
                // Send success message without entity data
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentSubjects.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentSubjects.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteEntertainmentSubject = async (req, res) => {
            try {
                await this.entertainmentSubjectService.deleteEntertainmentSubject(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.entertainmentSubjects.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentSubjects.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getEntertainmentSubjectById = async (req, res) => {
            try {
                const entertainmentSubject = await this.entertainmentSubjectService.getEntertainmentSubjectById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, entertainmentSubject, messages_1.messages.entertainmentSubjects.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentSubjects.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllEntertainmentSubjects = async (req, res) => {
            try {
                // Parse ageGroups query parameter - handle both single value and array
                let ageGroups;
                if (req.query.ageGroups) {
                    if (Array.isArray(req.query.ageGroups)) {
                        ageGroups = req.query.ageGroups;
                    }
                    else {
                        // It's a single value or comma-separated string
                        const ageGroupsStr = req.query.ageGroups;
                        ageGroups = ageGroupsStr.includes(",")
                            ? ageGroupsStr.split(",")
                            : [ageGroupsStr];
                    }
                }
                const queryParams = {
                    page: req.query.page ? Number(req.query.page) : undefined,
                    limit: req.query.limit ? Number(req.query.limit) : undefined,
                    search: req.query.search,
                    ageGroups: ageGroups,
                    gender: req.query.gender,
                    isActive: req.query.isActive === "true"
                        ? true
                        : req.query.isActive === "false"
                            ? false
                            : undefined,
                    languageId: req.query.languageId,
                };
                const result = await this.entertainmentSubjectService.getAllEntertainmentSubjects(queryParams);
                success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.entertainmentSubjects.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentSubjects.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update the getSimpleSubjectsList method to handle array of ageGroups
        this.getSimpleSubjectsList = async (req, res) => {
            try {
                // Handle ageGroups as potentially array or string
                let ageGroupsParam;
                if (req.query.ageGroups) {
                    if (Array.isArray(req.query.ageGroups)) {
                        ageGroupsParam = req.query.ageGroups.join(",");
                    }
                    else {
                        ageGroupsParam = req.query.ageGroups;
                    }
                }
                const gender = req.query.gender;
                const page = req.query.page ? Number(req.query.page) : undefined;
                const limit = req.query.limit ? Number(req.query.limit) : undefined;
                const result = await this.entertainmentSubjectService.getSimpleSubjectsList(ageGroupsParam, gender, page, limit);
                success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.entertainmentSubjects.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.entertainmentSubjects.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.EntertainmentSubjectController = EntertainmentSubjectController;
exports.EntertainmentSubjectController = EntertainmentSubjectController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IEntertainmentSubjectService")),
    __metadata("design:paramtypes", [Object])
], EntertainmentSubjectController);
//# sourceMappingURL=entertainment-subject.controller.js.map