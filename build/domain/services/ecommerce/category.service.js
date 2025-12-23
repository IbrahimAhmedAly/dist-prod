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
exports.CategoryService = void 0;
const tsyringe_1 = require("tsyringe");
const category_repository_1 = require("@/infrastructure/database/repositories/ecommerce/category.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const category_mapper_1 = require("@/domain/mappers/ecommerce/category.mapper");
const translationValidators_1 = require("@/utils/validators/translationValidators");
let CategoryService = class CategoryService {
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }
    async createCategory(data) {
        var _a;
        try {
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Prepare category data
            const categoryData = {
                name: data.name,
                image: data.image,
                isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true,
            };
            // Create category with translations
            await this.categoryRepository.createCategory(categoryData, data.translations);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.categories.errors.createFailed);
        }
    }
    async updateCategory(id, data) {
        try {
            const exists = await this.categoryRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.categories.errors.notFound);
            }
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Update category with translations
            await this.categoryRepository.updateCategory(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.categories.errors.updateFailed);
        }
    }
    async deleteCategory(id) {
        try {
            const exists = await this.categoryRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.categories.errors.notFound);
            }
            await this.categoryRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.categories.errors.deleteFailed);
        }
    }
    async getAllCategories() {
        try {
            // This is the correct way to use findAll with your BaseRepository
            const result = await this.categoryRepository.findAll({
                include: {
                    translations: true,
                },
            });
            return category_mapper_1.CategoryMapper.toDtoList(result.items);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.categories.errors.retrieveFailed);
        }
    }
    async getCategoryById(id) {
        try {
            const category = await this.categoryRepository.findById(id);
            if (!category) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.categories.errors.notFound);
            }
            return category_mapper_1.CategoryMapper.toDto(category);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.categories.errors.retrieveFailed);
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
exports.CategoryService = CategoryService;
exports.CategoryService = CategoryService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("CategoryRepository")),
    __metadata("design:paramtypes", [category_repository_1.CategoryRepository])
], CategoryService);
//# sourceMappingURL=category.service.js.map