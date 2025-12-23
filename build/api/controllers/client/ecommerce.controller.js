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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EcommerceController = void 0;
const tsyringe_1 = require("tsyringe");
const BaseController_1 = require("@/api/controllers/BaseController");
const messages_1 = require("@/utils/i18n/messages");
let EcommerceController = class EcommerceController extends BaseController_1.BaseController {
    constructor(ecommerceService) {
        super();
        this.ecommerceService = ecommerceService;
        /**
         * Get all categories with pagination
         */
        this.getCategories = async (req, res) => {
            const lang = res.locals.lang || "en";
            const serviceMethod = (params) => {
                return this.ecommerceService.getAllCategories(Object.assign(Object.assign({}, params), { lang }));
            };
            await this.handleGetAll(req, res, serviceMethod, ["name"], messages_1.messages.categories.retrieved, messages_1.messages.categories.errors.retrieveFailed);
        };
        /**
         * Get all products with pagination, search, filtering and sorting
         */
        this.getProducts = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { categoryId, sortBy, sortOrder } = req.query;
            // Extract these params to prevent them from being passed to the Prisma query
            const _a = req.query, { page, limit, search } = _a, otherParams = __rest(_a, ["page", "limit", "search"]);
            // Create a clean params object with only the fields that should be passed to findAll
            const queryParams = {
                page: page ? parseInt(page, 10) : 1,
                limit: limit ? parseInt(limit, 10) : 10,
                search: search,
            };
            const serviceMethod = (params) => {
                return this.ecommerceService.getAllProducts(Object.assign(Object.assign({}, params), { lang, categoryId: categoryId, sortBy: sortBy, sortOrder: sortOrder }));
            };
            await this.handleGetAll(req, res, serviceMethod, ["name"], messages_1.messages.products.retrieved, messages_1.messages.products.errors.retrieveFailed);
        };
    }
};
exports.EcommerceController = EcommerceController;
exports.EcommerceController = EcommerceController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IEcommerceService")),
    __metadata("design:paramtypes", [Object])
], EcommerceController);
//# sourceMappingURL=ecommerce.controller.js.map