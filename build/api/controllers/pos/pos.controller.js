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
exports.POSController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let POSController = class POSController {
    constructor(posService) {
        this.posService = posService;
        this.createPOS = async (req, res) => {
            try {
                await this.posService.createPOS(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.pos.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.pos.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updatePOS = async (req, res) => {
            try {
                await this.posService.updatePOS(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.pos.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.pos.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deletePOS = async (req, res) => {
            try {
                await this.posService.deletePOS(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.pos.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.pos.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getPOSById = async (req, res) => {
            try {
                const lang = res.locals.lang || "en";
                const pos = await this.posService.getPOSById(req.params.id, lang);
                success_interceptor_1.SuccessInterceptor.send(res, pos, messages_1.messages.pos.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.pos.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllPOS = async (req, res) => {
            try {
                const lang = res.locals.lang || "en";
                // Extract query parameters
                const { page = 1, limit = 10, search, orderBy, isActive } = req.query;
                // Build filter object
                const filters = {};
                if (isActive !== undefined) {
                    filters.isActive = isActive === "true";
                }
                // Prepare params for service
                const params = {
                    page: Number(page),
                    limit: Number(limit),
                    search: search,
                    searchFields: ["name", "email", "phoneNumber"],
                    filters,
                    orderBy: orderBy ? JSON.parse(orderBy) : undefined,
                    lang,
                };
                const result = await this.posService.getAllPOS(params);
                // Send paginated response
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.pos.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.pos.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getPOSEmployees = async (req, res) => {
            try {
                const lang = res.locals.lang || "en";
                const employees = await this.posService.getPOSEmployees(req.params.id, lang);
                success_interceptor_1.SuccessInterceptor.send(res, employees, messages_1.messages.pos.employeesRetrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.pos.errors.retrieveEmployeesFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.POSController = POSController;
exports.POSController = POSController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IPOSService")),
    __metadata("design:paramtypes", [Object])
], POSController);
//# sourceMappingURL=pos.controller.js.map