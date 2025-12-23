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
exports.ProductController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProductController = class ProductController {
    constructor(productService) {
        this.productService = productService;
        this.createProduct = async (req, res) => {
            try {
                await this.productService.createProduct(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.products.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.products.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateProduct = async (req, res) => {
            try {
                await this.productService.updateProduct(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.products.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.products.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteProduct = async (req, res) => {
            try {
                await this.productService.deleteProduct(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.products.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.products.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getProducts = async (req, res) => {
            try {
                // Extract pagination and filter parameters
                const { page = 1, limit = 10, search, orderBy, type, categoryId, isActive, } = req.query;
                // Build filter object based on query parameters
                const filters = {};
                if (type)
                    filters.type = type;
                if (categoryId)
                    filters.categoryId = categoryId;
                if (isActive !== undefined)
                    filters.isActive = isActive === "true";
                // Build search fields array for text search
                const searchFields = ["name", "description"];
                // Prepare params for repository
                const params = {
                    page: Number(page),
                    limit: Number(limit),
                    search: search,
                    searchFields,
                    filters,
                    orderBy: orderBy ? JSON.parse(orderBy) : undefined,
                };
                const result = await this.productService.getAllProducts(params);
                // Use pagination interceptor to format the response
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.products.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.products.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getProductById = async (req, res) => {
            try {
                const product = await this.productService.getProductById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, product, messages_1.messages.products.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.products.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ProductController = ProductController;
exports.ProductController = ProductController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IProductService")),
    __metadata("design:paramtypes", [Object])
], ProductController);
//# sourceMappingURL=product.controller.js.map