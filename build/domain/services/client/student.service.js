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
exports.StudentService = void 0;
const tsyringe_1 = require("tsyringe");
const student_repository_1 = require("@/infrastructure/database/repositories/client/student.repository");
const student_mapper_1 = require("@/domain/mappers/client/student.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let StudentService = class StudentService {
    constructor(studentRepository) {
        this.studentRepository = studentRepository;
    }
    async createStudent(userId, data) {
        // Check if civil ID already exists
        const civilIdExists = await this.studentRepository.checkCivilIdExists(data.civilId);
        if (civilIdExists) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.student.errors.civilIdExists);
        }
        // Create student
        const student = await this.studentRepository.createStudent(userId, data);
        // Return mapped response
        return student_mapper_1.StudentMapper.toResponseDto(student, messages_1.messages.student.created);
    }
    async getStudentsByUserId(userId, page, limit) {
        const { students, totalItems } = await this.studentRepository.findByUserId(userId, page, limit);
        return {
            students: students.map(student_mapper_1.StudentMapper.toListResponseDto),
            totalItems,
        };
    }
    async getStudentById(userId, studentId) {
        const student = await this.studentRepository.findByIdAndUserId(studentId, userId);
        if (!student) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.student.errors.notFound);
        }
        return student_mapper_1.StudentMapper.toResponseDto(student, messages_1.messages.student.retrieved);
    }
};
exports.StudentService = StudentService;
exports.StudentService = StudentService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("StudentRepository")),
    __metadata("design:paramtypes", [student_repository_1.StudentRepository])
], StudentService);
//# sourceMappingURL=student.service.js.map