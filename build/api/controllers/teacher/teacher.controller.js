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
exports.TeacherController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let TeacherController = class TeacherController {
    constructor(teacherService) {
        this.teacherService = teacherService;
        this.createTeacher = async (req, res) => {
            try {
                await this.teacherService.createTeacher(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.teacherMessages.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.teacherMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateTeacher = async (req, res) => {
            try {
                await this.teacherService.updateTeacher(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.teacherMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.teacherMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteTeacher = async (req, res) => {
            try {
                await this.teacherService.deleteTeacher(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.teacherMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.teacherMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getTeachers = async (req, res) => {
            try {
                // Extract pagination and filter parameters
                const { page = 1, limit = 10, search, orderBy, isActive, gender, educationType, academicDegree, } = req.query;
                // Build filter object based on query parameters
                const filters = {};
                if (isActive !== undefined)
                    filters.isActive = isActive === "true";
                if (gender)
                    filters.gender = gender;
                if (educationType)
                    filters.educationType = educationType;
                if (academicDegree)
                    filters.academicDegree = academicDegree;
                // Prepare params for repository
                const params = {
                    page: Number(page),
                    limit: Number(limit),
                    search: search,
                    searchFields: ["teacherId", "name", "nameAr", "civilId", "phoneNumber"],
                    filters,
                    orderBy: orderBy ? JSON.parse(orderBy) : undefined,
                };
                const result = await this.teacherService.getAllTeachers(params);
                // Use pagination interceptor to format the response
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.teacherMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.teacherMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getTeacherById = async (req, res) => {
            try {
                const teacher = await this.teacherService.getTeacherById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, teacher, messages_1.messages.teacherMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.teacherMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.TeacherController = TeacherController;
exports.TeacherController = TeacherController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ITeacherService")),
    __metadata("design:paramtypes", [Object])
], TeacherController);
//# sourceMappingURL=teacher.controller.js.map