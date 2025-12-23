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
exports.ProductGroupService = void 0;
const tsyringe_1 = require("tsyringe");
const product_group_repository_1 = require("@/infrastructure/database/repositories/ecommerce/product-group.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProductGroupService = class ProductGroupService {
    constructor(productGroupRepository) {
        this.productGroupRepository = productGroupRepository;
    }
    async assignProduct(data) {
        try {
            await this.productGroupRepository.assignProduct(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.productGroups.errors.assignFailed);
        }
    }
    async removeAssignment(data) {
        try {
            await this.productGroupRepository.removeAssignment(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.productGroups.errors.removeFailed);
        }
    }
    async getGroupProducts() {
        try {
            const products = await this.productGroupRepository.getGroupProducts();
            return products.map((product) => ({
                groupProductId: product.id,
                groupProductName: product.name,
                assignedCount: product._count.groupAssignments,
            }));
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.productGroups.errors.retrieveFailed);
        }
    }
    async getGroupProductDetails(groupProductId) {
        try {
            const groupProduct = (await this.productGroupRepository.getGroupProductDetails(groupProductId));
            if (!groupProduct) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.productGroups.errors.notFound);
            }
            // Map assigned products to DTO format
            const assignedProducts = groupProduct.groupAssignments.map((assignment) => ({
                assignmentId: assignment.id,
                productId: assignment.assignedProduct.id,
                name: assignment.assignedProduct.name,
                price: assignment.assignedProduct.price,
                type: assignment.assignedProduct.type,
                // Add more fields as needed
                image: assignment.assignedProduct.images &&
                    assignment.assignedProduct.images.length > 0
                    ? assignment.assignedProduct.images[0].image
                    : null,
            }));
            return {
                id: groupProduct.id,
                name: groupProduct.name,
                description: groupProduct.description,
                price: groupProduct.price,
                // Include other relevant fields
                assignedProducts,
            };
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.productGroups.errors.retrieveFailed);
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
exports.ProductGroupService = ProductGroupService;
exports.ProductGroupService = ProductGroupService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ProductGroupRepository")),
    __metadata("design:paramtypes", [product_group_repository_1.ProductGroupRepository])
], ProductGroupService);
//# sourceMappingURL=product-group.service.js.map