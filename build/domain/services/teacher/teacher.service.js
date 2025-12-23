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
exports.TeacherService = void 0;
const tsyringe_1 = require("tsyringe");
const teacher_repository_1 = require("@/infrastructure/database/repositories/teacher/teacher.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const teacher_mapper_1 = require("@/domain/mappers/teacher/teacher.mapper");
const generate_teacher_id_helper_1 = require("@/utils/helpers/generate-teacher-id.helper");
const password_util_1 = require("@/utils/auth/password.util");
let TeacherService = class TeacherService {
    constructor(teacherRepository) {
        this.teacherRepository = teacherRepository;
    }
    async createTeacher(data) {
        try {
            // Check if teacher with the same civilId already exists
            const existingTeacher = await this.teacherRepository.findOne({
                civilId: data.civilId,
            });
            if (existingTeacher) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.teacherMessages.errors.civilIdAlreadyExists);
            }
            // const existingEmail = await this.teacherRepository.findOne({
            //   email: data.email,
            // });
            // if (existingEmail) {
            //   throw ApplicationError.Conflict(
            //     "Teacher with this email already exists."
            //   );
            // }
            // Validate number of teaching certifications
            if (data.teachingCertifications &&
                data.teachingCertifications.length > 3) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.teacherMessages.errors.tooManyCertifications);
            }
            // Auto-generate unique, user-friendly teacherId
            const teacherId = (0, generate_teacher_id_helper_1.generateTeacherId)();
            // Hash the password before saving
            const hashedPassword = await (0, password_util_1.hashPassword)(data.password);
            // Create teacher with all related data including auto-generated teacherId
            await this.teacherRepository.createTeacher(Object.assign(Object.assign({}, data), { teacherId, password: hashedPassword }));
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.teacherMessages.errors.createFailed);
        }
    }
    async updateTeacher(id, data) {
        try {
            // Check if teacher exists
            const existingTeacher = await this.teacherRepository.findById(id);
            if (!existingTeacher) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.teacherMessages.errors.notFound);
            }
            // If email is being updated, check that it's not already in use
            if (data.email && data.email !== existingTeacher.email) {
                const teacherWithSameEmail = await this.teacherRepository.findOne({
                    email: data.email,
                });
                if (teacherWithSameEmail) {
                    throw ApplicationError_1.ApplicationError.Conflict("Teacher with this email already exists");
                }
            }
            // If civilId is being updated, check that it's not already in use
            if (data.civilId && data.civilId !== existingTeacher.civilId) {
                const teacherWithSameCivilId = await this.teacherRepository.findOne({
                    civilId: data.civilId,
                });
                if (teacherWithSameCivilId) {
                    throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.teacherMessages.errors.civilIdAlreadyExists);
                }
            }
            // Validate number of teaching certifications
            if (data.teachingCertifications &&
                data.teachingCertifications.length > 3) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.teacherMessages.errors.tooManyCertifications);
            }
            // Hash password if it's being updated
            let updatedData = Object.assign({}, data);
            if (data.password) {
                const hashedPassword = await (0, password_util_1.hashPassword)(data.password);
                updatedData.password = hashedPassword;
            }
            // Use zoneToZoneGroupIds directly from the request body
            // No need for conversion since we're directly getting the IDs we need
            // Update teacher with all related data
            await this.teacherRepository.updateTeacher(id, updatedData);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.teacherMessages.errors.updateFailed);
        }
    }
    async deleteTeacher(id) {
        try {
            const existingTeacher = await this.teacherRepository.findById(id);
            if (!existingTeacher) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.teacherMessages.errors.notFound);
            }
            await this.teacherRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.teacherMessages.errors.deleteFailed);
        }
    }
    async getAllTeachers(params) {
        try {
            const result = await this.teacherRepository.findAll(params);
            return Object.assign(Object.assign({}, result), { items: teacher_mapper_1.TeacherMapper.toSimpleDtoArray(result.items) });
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.teacherMessages.errors.retrieveFailed);
        }
    }
    async getTeacherById(id) {
        try {
            const teacher = await this.teacherRepository.findById(id);
            if (!teacher) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.teacherMessages.errors.notFound);
            }
            return teacher_mapper_1.TeacherMapper.toDto(teacher);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.teacherMessages.errors.retrieveFailed);
        }
    }
    /**
     * Standardized error handling for service methods
     */
    handleServiceError(error, defaultMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        throw ApplicationError_1.ApplicationError.Internal(defaultMessage);
    }
};
exports.TeacherService = TeacherService;
exports.TeacherService = TeacherService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("TeacherRepository")),
    __metadata("design:paramtypes", [teacher_repository_1.TeacherRepository])
], TeacherService);
//# sourceMappingURL=teacher.service.js.map