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
exports.StudentController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const controller_wrappers_1 = require("@/api/middlewares/controller-wrappers");
const messages_1 = require("@/utils/i18n/messages");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
let StudentController = class StudentController {
    constructor(studentService) {
        this.studentService = studentService;
        this.createStudent = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const result = await this.studentService.createStudent(req.user.userId, req.body);
            success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.student.created, 201);
        }, messages_1.messages.student.errors.createFailed);
        this.getStudents = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const { page = 1, limit = 10 } = req.query;
            const { students, totalItems } = await this.studentService.getStudentsByUserId(req.user.userId, Number(page), Number(limit));
            const paginationParams = pagination_interceptor_1.PaginationInterceptor.calculatePagination(totalItems, Number(page), Number(limit));
            pagination_interceptor_1.PaginationInterceptor.send(res, students, paginationParams, messages_1.messages.student.retrieved);
        }, messages_1.messages.student.errors.retrieveFailed);
        this.getStudentById = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const student = await this.studentService.getStudentById(req.user.userId, req.params.id);
            success_interceptor_1.SuccessInterceptor.send(res, student, messages_1.messages.student.retrieved);
        }, messages_1.messages.student.errors.retrieveFailed);
    }
};
exports.StudentController = StudentController;
exports.StudentController = StudentController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IStudentService")),
    __metadata("design:paramtypes", [Object])
], StudentController);
//# sourceMappingURL=student.controller.js.map