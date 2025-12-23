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
exports.VariantService = void 0;
const tsyringe_1 = require("tsyringe");
const variant_repository_1 = require("@/infrastructure/database/repositories/ecommerce/variant.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const variant_mapper_1 = require("@/domain/mappers/ecommerce/variant.mapper");
let VariantService = class VariantService {
    constructor(variantRepository) {
        this.variantRepository = variantRepository;
    }
    async createVariant(data) {
        var _a;
        try {
            // Validate that all attributes have valid types
            const invalidAttributes = data.attributes.filter((attr) => !data.variantTypes.includes(attr.type));
            if (invalidAttributes.length > 0) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.variants.errors.invalidAttributeType);
            }
            // Validate color attributes have color code
            const invalidColorAttributes = data.attributes.filter((attr) => attr.type === "color" && !attr.colorCode);
            if (invalidColorAttributes.length > 0) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.variants.errors.colorCodeRequired);
            }
            // Prepare variant data
            const variantData = {
                categoryId: data.categoryId,
                variantTypes: data.variantTypes,
                isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true,
            };
            // Create variant with attributes
            await this.variantRepository.createVariant(variantData, data.attributes);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.variants.errors.createFailed);
        }
    }
    async updateVariant(id, data) {
        try {
            const variant = await this.variantRepository.findById(id);
            if (!variant) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.variants.errors.notFound);
            }
            // If changing variant types, validate all attributes have valid types
            if (data.variantTypes && data.attributes) {
                const variantTypes = data.variantTypes; // Create a non-nullable reference
                const invalidAttributes = data.attributes.filter((attr) => !variantTypes.includes(attr.type));
                if (invalidAttributes.length > 0) {
                    throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.variants.errors.invalidAttributeType);
                }
            }
            // If not changing variant types but changing attributes, validate against existing variant types
            if (!data.variantTypes && data.attributes) {
                const invalidAttributes = data.attributes.filter((attr) => !variant.variantTypes.includes(attr.type));
                if (invalidAttributes.length > 0) {
                    throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.variants.errors.invalidAttributeType);
                }
            }
            // Validate color attributes have color code
            if (data.attributes) {
                const invalidColorAttributes = data.attributes.filter((attr) => attr.type === "color" && !attr.colorCode);
                if (invalidColorAttributes.length > 0) {
                    throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.variants.errors.colorCodeRequired);
                }
            }
            // Update variant with attributes
            await this.variantRepository.updateVariant(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.variants.errors.updateFailed);
        }
    }
    async deleteVariant(id) {
        try {
            const exists = await this.variantRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.variants.errors.notFound);
            }
            await this.variantRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.variants.errors.deleteFailed);
        }
    }
    async getAllVariants(page = 1, limit = 10) {
        try {
            const result = await this.variantRepository.findAll({
                page,
                limit,
                include: {
                    attributes: true,
                    category: true, // Include category in the query
                },
            });
            // We need to correctly add the category data while maintaining the PaginatedResult structure
            const mappedItems = result.items.map((item) => {
                const variantDto = variant_mapper_1.VariantMapper.toDto(item);
                // Add category info to the DTO
                if (item.category) {
                    variantDto.category = {
                        id: item.category.id,
                        name: item.category.name,
                    };
                }
                return variantDto;
            });
            return {
                items: mappedItems,
                total: result.total,
                page: result.page,
                limit: result.limit,
                totalPages: result.totalPages,
                hasNextPage: result.hasNextPage,
                hasPreviousPage: result.hasPreviousPage,
            };
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.variants.errors.retrieveFailed);
        }
    }
    async getVariantById(id) {
        try {
            const variant = await this.variantRepository.findById(id);
            if (!variant) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.variants.errors.notFound);
            }
            return variant_mapper_1.VariantMapper.toDto(variant);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.variants.errors.retrieveFailed);
        }
    }
    async getVariantsByCategory(categoryId) {
        try {
            const variants = await this.variantRepository.findByCriteria({
                where: { categoryId },
                include: {
                    attributes: true,
                    category: true,
                },
            });
            if (!variants || variants.length === 0) {
                return [];
            }
            return variants.map((variant) => variant_mapper_1.VariantMapper.toDto(variant));
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.variants.errors.retrieveFailed);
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
exports.VariantService = VariantService;
exports.VariantService = VariantService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("VariantRepository")),
    __metadata("design:paramtypes", [variant_repository_1.VariantRepository])
], VariantService);
//# sourceMappingURL=variant.service.js.map