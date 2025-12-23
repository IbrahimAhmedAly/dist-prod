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
exports.EcommerceService = void 0;
const tsyringe_1 = require("tsyringe");
const category_repository_1 = require("@/infrastructure/database/repositories/client/category.repository");
const product_repository_1 = require("@/infrastructure/database/repositories/client/product.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const ecommerce_messages_1 = require("@/utils/i18n/client/ecommerce.messages");
const ecommerce_mapper_1 = require("@/domain/mappers/client/ecommerce.mapper");
let EcommerceService = class EcommerceService {
    constructor(categoryRepository, productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }
    async getAllCategories(params) {
        try {
            const lang = (params === null || params === void 0 ? void 0 : params.lang) || "en";
            const includeOptions = {};
            // For English requests, we don't need translations
            // For non-English, only include translations for the requested language
            if (lang !== "en") {
                includeOptions.translations = {
                    where: {
                        languageId: lang,
                    },
                };
            }
            // Merge with any existing include params
            const mergedParams = Object.assign(Object.assign({}, params), { filters: Object.assign(Object.assign({}, params === null || params === void 0 ? void 0 : params.filters), { isActive: true }), include: Object.assign(Object.assign({}, includeOptions), ((params === null || params === void 0 ? void 0 : params.include) || {})) });
            const result = await this.categoryRepository.findAll(mergedParams);
            return Object.assign(Object.assign({}, result), { items: ecommerce_mapper_1.EcommerceMapper.toCategoryListDtoArray(result.items, lang) });
        }
        catch (error) {
            this.handleServiceError(error, ecommerce_messages_1.ecommerceMessages.ecommerce.categories.errors.retrieveFailed);
        }
    }
    async getAllProducts(params) {
        try {
            const lang = (params === null || params === void 0 ? void 0 : params.lang) || "en";
            const includeOptions = {
                images: true,
            };
            // For non-English requests, include translations for the requested language
            if (lang !== "en") {
                includeOptions.translations = {
                    where: {
                        languageId: lang,
                    },
                };
            }
            // Include category with translations if needed
            includeOptions.category = {
                include: {},
            };
            if (lang !== "en") {
                includeOptions.category = {
                    include: {
                        translations: {
                            where: {
                                languageId: lang,
                            },
                        },
                    },
                };
            }
            // Base filters - only include valid Prisma filters
            const filters = {
                isActive: true,
            };
            // Add category filter if provided
            if (params === null || params === void 0 ? void 0 : params.categoryId) {
                filters.categoryId = params.categoryId;
            }
            // Handle sorting - create OrderBy object based on sortBy and sortOrder
            let orderBy = { createdAt: "desc" }; // Default sort
            if (params === null || params === void 0 ? void 0 : params.sortBy) {
                // Get sort direction
                const sortOrder = params.sortOrder || "asc";
                // Handle different sort fields
                switch (params.sortBy) {
                    case "name":
                        orderBy = { name: sortOrder };
                        break;
                    case "price":
                        orderBy = { price: sortOrder };
                        break;
                    case "createdAt":
                        orderBy = { createdAt: sortOrder };
                        break;
                    default:
                        // If sortBy is a valid field name, use it directly
                        if (this.isValidSortField(params.sortBy)) {
                            orderBy = { [params.sortBy]: sortOrder };
                        }
                }
            }
            // Create a clean params object with only the fields the repository should handle
            const cleanParams = {
                page: params === null || params === void 0 ? void 0 : params.page,
                limit: params === null || params === void 0 ? void 0 : params.limit,
                search: params === null || params === void 0 ? void 0 : params.search,
                orderBy: orderBy,
                filters: filters,
                include: Object.assign(Object.assign({}, includeOptions), ((params === null || params === void 0 ? void 0 : params.include) || {})),
            };
            const result = await this.productRepository.findAll(cleanParams);
            return Object.assign(Object.assign({}, result), { items: ecommerce_mapper_1.EcommerceMapper.toProductListDtoArray(result.items, lang) });
        }
        catch (error) {
            this.handleServiceError(error, ecommerce_messages_1.ecommerceMessages.ecommerce.products.errors.retrieveFailed);
        }
    }
    /**
     * Check if a field is valid for sorting
     */
    isValidSortField(field) {
        // Add all valid sort fields from your Product model
        const validFields = [
            "id",
            "name",
            "price",
            "discount",
            "createdAt",
            "updatedAt",
            "stock",
            "fees",
            "cost",
        ];
        return validFields.includes(field);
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
exports.EcommerceService = EcommerceService;
exports.EcommerceService = EcommerceService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("CategoryRepository")),
    __param(1, (0, tsyringe_1.inject)("ProductRepository")),
    __metadata("design:paramtypes", [category_repository_1.CategoryRepository,
        product_repository_1.ProductRepository])
], EcommerceService);
//# sourceMappingURL=ecommerce.service.js.map