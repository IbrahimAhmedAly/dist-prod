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
exports.ProductGroupController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProductGroupController = class ProductGroupController {
    constructor(productGroupService) {
        this.productGroupService = productGroupService;
        /**
         * Assign a product to a group product
         * POST /api/product-groups/assign
         */
        this.assignProduct = async (req, res) => {
            try {
                await this.productGroupService.assignProduct(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.productGroups.assigned, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.productGroups.errors.assignFailed, 500, undefined, error);
                }
            }
        };
        /**
         * Remove a product from a group
         * POST /api/product-groups/remove
         */
        this.removeAssignment = async (req, res) => {
            try {
                await this.productGroupService.removeAssignment(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.productGroups.removed);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.productGroups.errors.removeFailed, 500, undefined, error);
                }
            }
        };
        /**
         * Get a list of all products that can be used as groups (where addOnGroup = true)
         * GET /api/product-groups
         */
        this.getGroupProducts = async (req, res) => {
            try {
                const products = await this.productGroupService.getGroupProducts();
                success_interceptor_1.SuccessInterceptor.send(res, products, messages_1.messages.productGroups.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.productGroups.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        /**
         * Get details of a specific group product with all its assigned products
         * GET /api/product-groups/:id
         */
        this.getGroupProductDetails = async (req, res) => {
            try {
                const productDetails = await this.productGroupService.getGroupProductDetails(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, productDetails, messages_1.messages.productGroups.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.productGroups.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ProductGroupController = ProductGroupController;
exports.ProductGroupController = ProductGroupController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IProductGroupService")),
    __metadata("design:paramtypes", [Object])
], ProductGroupController);
//# sourceMappingURL=product-group.controller.js.map