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
exports.EntertainmentCategoryService = void 0;
const tsyringe_1 = require("tsyringe");
const entertainment_category_repository_1 = require("@/infrastructure/database/repositories/program/entertainment-category.repository");
const entertainment_subject_repository_1 = require("@/infrastructure/database/repositories/program/entertainment-subject.repository");
const entertainment_category_mapper_1 = require("@/domain/mappers/program/entertainment-category.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let EntertainmentCategoryService = class EntertainmentCategoryService {
    constructor(categoryRepository, entertainmentSubjectRepository) {
        this.categoryRepository = categoryRepository;
        this.entertainmentSubjectRepository = entertainmentSubjectRepository;
    }
    async createCategory(data) {
        // Validate all entertainment subjects exist
        for (const subjectId of data.entertainmentSubjectIds) {
            const subject = await this.entertainmentSubjectRepository.findById(subjectId);
            if (!subject) {
                throw new ApplicationError_1.ApplicationError(`${messages_1.messages.entertainmentSubjects.errors.notFound.en} (ID: ${subjectId})`, 404);
            }
        }
        // Create the category with translations and entertainment subject associations
        const categoryId = await this.categoryRepository.createWithTranslationsAndEntertainmentSubjects(data);
        return categoryId;
    }
    async updateCategory(id, data) {
        // Verify category exists
        const category = await this.categoryRepository.findById(id);
        if (!category) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentCategories.errors.notFound, 404);
        }
        // If updating entertainment subject associations, verify all subjects exist
        if (data.entertainmentSubjectIds &&
            data.entertainmentSubjectIds.length > 0) {
            for (const subjectId of data.entertainmentSubjectIds) {
                const subject = await this.entertainmentSubjectRepository.findById(subjectId);
                if (!subject) {
                    throw new ApplicationError_1.ApplicationError(`${messages_1.messages.entertainmentSubjects.errors.notFound.en} (ID: ${subjectId})`, 404);
                }
            }
        }
        // Update the category
        await this.categoryRepository.updateWithTranslationsAndEntertainmentSubjects(id, data);
    }
    async deleteCategory(id) {
        // Verify category exists
        const category = await this.categoryRepository.findById(id);
        if (!category) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentCategories.errors.notFound, 404);
        }
        // Delete the category (cascade delete will handle translations and subject associations)
        await this.categoryRepository.delete(id);
    }
    async getCategoryById(id) {
        const category = await this.categoryRepository.findById(id);
        if (!category) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentCategories.errors.notFound, 404);
        }
        return entertainment_category_mapper_1.EntertainmentCategoryMapper.toDetailDto(category);
    }
    async getAllCategories(params) {
        const [categories, total] = await this.categoryRepository.findAllWithFilters({
            page: params.page || 1,
            limit: params.limit || 10,
            search: params.search,
            isActive: params.isActive,
            languageId: params.languageId,
        });
        // Map the categories to DTOs
        const data = entertainment_category_mapper_1.EntertainmentCategoryMapper.toListDtoArray(categories);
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
exports.EntertainmentCategoryService = EntertainmentCategoryService;
exports.EntertainmentCategoryService = EntertainmentCategoryService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("EntertainmentCategoryRepository")),
    __param(1, (0, tsyringe_1.inject)("EntertainmentSubjectRepository")),
    __metadata("design:paramtypes", [entertainment_category_repository_1.EntertainmentCategoryRepository,
        entertainment_subject_repository_1.EntertainmentSubjectRepository])
], EntertainmentCategoryService);
//# sourceMappingURL=entertainment-category.service.js.map