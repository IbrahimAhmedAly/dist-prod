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
exports.EntertainmentSubjectService = void 0;
const tsyringe_1 = require("tsyringe");
const entertainment_subject_repository_1 = require("@/infrastructure/database/repositories/program/entertainment-subject.repository");
const entertainment_subject_mapper_1 = require("@/domain/mappers/program/entertainment-subject.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let EntertainmentSubjectService = class EntertainmentSubjectService {
    constructor(entertainmentSubjectRepository) {
        this.entertainmentSubjectRepository = entertainmentSubjectRepository;
    }
    async createEntertainmentSubject(data) {
        // Check if a subject with the same name, age group settings, and gender already exists
        const existingSubject = await this.entertainmentSubjectRepository.findOne({
            name: data.name,
            ageGroupSettingIds: data.ageGroupSettingIds,
            gender: data.gender,
        });
        if (existingSubject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentSubjects.errors.alreadyExists, 409);
        }
        // Create the entertainment subject with translations and age groups
        await this.entertainmentSubjectRepository.createWithTranslations(data);
    }
    async updateEntertainmentSubject(id, data) {
        var _a;
        // First check if the entertainment subject exists
        const entertainmentSubject = await this.entertainmentSubjectRepository.findById(id);
        if (!entertainmentSubject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentSubjects.errors.notFound, 404);
        }
        // If changing name, age groups, or gender, check for duplicate
        if ((data.name && data.name !== entertainmentSubject.name) ||
            (data.ageGroups &&
                !this.areAgeGroupsEqual(data.ageGroups, entertainmentSubject.ageGroups)) ||
            (data.gender && data.gender !== entertainmentSubject.gender)) {
            // Extract IDs from age groups objects for comparison
            const ageGroupSettingIds = data.ageGroups
                ? data.ageGroups.map((ag) => ag.id)
                : entertainmentSubject.ageGroups.map((ag) => ag.id);
            const checkData = {
                name: data.name || entertainmentSubject.name,
                ageGroupSettingIds: ageGroupSettingIds,
                gender: data.gender || entertainmentSubject.gender,
            };
            const existingSubject = await this.entertainmentSubjectRepository.findOne(checkData);
            if (existingSubject && existingSubject.id !== id) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentSubjects.errors.alreadyExists, 409);
            }
        }
        // Convert ageGroups to ageGroupSettingIds for the repository
        const ageGroupSettingIds = (_a = data.ageGroups) === null || _a === void 0 ? void 0 : _a.map((ag) => ag.id);
        // Prepare data for repository update
        const updateData = Object.assign(Object.assign({}, data), { ageGroupSettingIds: ageGroupSettingIds });
        // Update the entertainment subject with translations and age groups
        await this.entertainmentSubjectRepository.updateWithTranslations(id, updateData);
    }
    // Helper to compare age group arrays by their IDs
    areAgeGroupsEqual(ageGroups1, ageGroups2) {
        if (ageGroups1.length !== ageGroups2.length)
            return false;
        // Extract IDs and sort them for comparison
        const ids1 = ageGroups1.map((ag) => ag.id).sort();
        const ids2 = ageGroups2.map((ag) => ag.id).sort();
        return ids1.every((id, index) => id === ids2[index]);
    }
    // Helper to compare arrays
    areArraysEqual(arr1, arr2) {
        if (arr1.length !== arr2.length)
            return false;
        // Sort arrays to ensure comparison works regardless of order
        const sorted1 = [...arr1].sort();
        const sorted2 = [...arr2].sort();
        return sorted1.every((value, index) => value === sorted2[index]);
    }
    async deleteEntertainmentSubject(id) {
        // Check if the entertainment subject exists
        const entertainmentSubject = await this.entertainmentSubjectRepository.findById(id);
        if (!entertainmentSubject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentSubjects.errors.notFound, 404);
        }
        await this.entertainmentSubjectRepository.delete(id);
    }
    async getEntertainmentSubjectById(id) {
        const entertainmentSubject = await this.entertainmentSubjectRepository.findById(id);
        if (!entertainmentSubject) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentSubjects.errors.notFound, 404);
        }
        return entertainment_subject_mapper_1.EntertainmentSubjectMapper.toDetailDto(entertainmentSubject);
    }
    async getAllEntertainmentSubjects(params) {
        var _a;
        // Convert AgeGroup[] to string[] (ageGroupSettingIds) if needed
        const ageGroupIds = (_a = params.ageGroups) === null || _a === void 0 ? void 0 : _a.map((ag) => ag.toString());
        const [entertainmentSubjects, total] = await this.entertainmentSubjectRepository.findAllWithFilters({
            page: params.page || 1,
            limit: params.limit || 10,
            search: params.search,
            ageGroups: ageGroupIds,
            gender: params.gender,
            isActive: params.isActive,
            languageId: params.languageId,
        });
        // Map the subjects to DTOs
        const data = entertainment_subject_mapper_1.EntertainmentSubjectMapper.toListDtoArray(entertainmentSubjects);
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
    // Method for getting simplified list by age group and gender
    async getSimpleSubjectsList(ageGroups, gender, page, limit) {
        // Convert ageGroups string to array of age group setting IDs
        let ageGroupSettingIds;
        if (ageGroups) {
            // Handle both comma-separated string and single value
            ageGroupSettingIds = ageGroups.includes(",")
                ? ageGroups.split(",")
                : [ageGroups];
        }
        const [subjects, total] = await this.entertainmentSubjectRepository.findSimpleList({
            page: page || 1,
            limit: limit || 10,
            ageGroups: ageGroupSettingIds,
            gender: gender,
        });
        // Calculate pagination info
        const pageNum = Number(page) || 1;
        const limitNum = Number(limit) || 10;
        const totalPages = Math.ceil(total / limitNum);
        return {
            data: subjects,
            pagination: {
                page: pageNum,
                limit: limitNum,
                totalItems: total,
                totalPages,
            },
        };
    }
};
exports.EntertainmentSubjectService = EntertainmentSubjectService;
exports.EntertainmentSubjectService = EntertainmentSubjectService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("EntertainmentSubjectRepository")),
    __metadata("design:paramtypes", [entertainment_subject_repository_1.EntertainmentSubjectRepository])
], EntertainmentSubjectService);
//# sourceMappingURL=entertainment-subject.service.js.map