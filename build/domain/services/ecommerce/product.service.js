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
exports.ProductService = void 0;
const tsyringe_1 = require("tsyringe");
const product_repository_1 = require("@/infrastructure/database/repositories/ecommerce/product.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const product_mapper_1 = require("@/domain/mappers/ecommerce/product.mapper");
const translationValidators_1 = require("@/utils/validators/translationValidators");
const product_entity_1 = require("@/domain/entities/ecommerce/product.entity");
let ProductService = class ProductService {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async createProduct(data) {
        try {
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Create product with all related data
            await this.productRepository.createProduct(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.products.errors.createFailed);
        }
    }
    async updateProduct(id, data) {
        try {
            const exists = await this.productRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.products.errors.notFound);
            }
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Update product with all related data
            await this.productRepository.updateProduct(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.products.errors.updateFailed);
        }
    }
    async deleteProduct(id) {
        try {
            const exists = await this.productRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.products.errors.notFound);
            }
            await this.productRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.products.errors.deleteFailed);
        }
    }
    async getAllProducts(params) {
        var _a;
        try {
            // Define the include object with proper type to allow for dynamic properties
            const defaultInclude = {
                translations: true,
                images: true,
            };
            // Add variant combinations include for physical products
            if (((_a = params === null || params === void 0 ? void 0 : params.filters) === null || _a === void 0 ? void 0 : _a.type) === product_entity_1.ProductType.PHYSICAL) {
                // Fix: Use the correct Prisma relation name
                defaultInclude.ProductVariantCombination = {
                    include: {
                        attributes: {
                            include: {
                                variantAttribute: true,
                            },
                        },
                    },
                };
            }
            // Merge with any existing include params
            const mergedParams = Object.assign(Object.assign({}, params), { include: Object.assign(Object.assign({}, defaultInclude), ((params === null || params === void 0 ? void 0 : params.include) || {})) });
            const result = await this.productRepository.findAll(mergedParams);
            return Object.assign(Object.assign({}, result), { items: product_mapper_1.ProductMapper.toListDtoArray(result.items) });
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.products.errors.retrieveFailed);
        }
    }
    async getProductById(id) {
        try {
            const product = await this.productRepository.findById(id);
            if (!product) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.products.errors.notFound);
            }
            return product_mapper_1.ProductMapper.toDetailDto(product);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.products.errors.retrieveFailed);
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
exports.ProductService = ProductService;
exports.ProductService = ProductService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ProductRepository")),
    __metadata("design:paramtypes", [product_repository_1.ProductRepository])
], ProductService);
//# sourceMappingURL=product.service.js.map