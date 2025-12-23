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
exports.SubjectService = void 0;
const tsyringe_1 = require("tsyringe");
const subject_repository_1 = require("@/infrastructure/database/repositories/program/subject.repository");
const subject_mapper_1 = require("@/domain/mappers/program/subject.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let SubjectService = class SubjectService {
    constructor(subjectRepository) {
        this.subjectRepository = subjectRepository;
    }
    async createSubject(data) {
        await this.subjectRepository.createWithTranslations(data);
    }
    async updateSubject(id, data) {
        const subject = await this.subjectRepository.findById(id);
        if (!subject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.subjects.errors.notFound, 404);
        }
        await this.subjectRepository.updateWithTranslations(id, data);
    }
    async deleteSubject(id) {
        const subject = await this.subjectRepository.findById(id);
        if (!subject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.subjects.errors.notFound, 404);
        }
        await this.subjectRepository.delete(id);
    }
    async getSubjectById(id) {
        const subject = await this.subjectRepository.findById(id);
        if (!subject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.subjects.errors.notFound, 404);
        }
        // Ensure translations are included in the result
        const detailDto = subject_mapper_1.SubjectMapper.toDetailDto(subject);
        // Log to verify translations are included
        console.log("Subject detail with translations:", detailDto);
        return detailDto;
    }
    async getAllSubjects(params) {
        const [subjects, total] = await this.subjectRepository.findAllWithFilters({
            page: params.page || 1,
            limit: params.limit || 10,
            search: params.search,
            educationType: params.educationType,
            languageId: params.languageId,
            isActive: params.isActive,
        });
        // Map the subjects to DTOs
        const data = subject_mapper_1.SubjectMapper.toListDtoArray(subjects);
        // Log to verify translations are included
        console.log("Subjects data with translations sample:", data.length > 0
            ? {
                firstItem: data[0],
                hasTranslations: data[0].translations ? "yes" : "no",
            }
            : "No subjects found");
        // Calculate pagination info
        const page = Number(params.page) || 1;
        const limit = Number(params.limit) || 10;
        const totalPages = Math.ceil(total / limit);
        return {
            data,
            pagination: {
                page,
                limit,
                totalItems: total,
                totalPages,
            },
        };
    }
};
exports.SubjectService = SubjectService;
exports.SubjectService = SubjectService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("SubjectRepository")),
    __metadata("design:paramtypes", [subject_repository_1.SubjectRepository])
], SubjectService);
//# sourceMappingURL=subject.service.js.map