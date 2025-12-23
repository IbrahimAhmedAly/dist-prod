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
exports.AdminUserController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
let AdminUserController = class AdminUserController {
    constructor(adminUserService) {
        this.adminUserService = adminUserService;
        this.createAdminUser = async (req, res) => {
            try {
                await this.adminUserService.createAdminUser(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.adminUsers.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.adminUsers.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateAdminUser = async (req, res) => {
            try {
                await this.adminUserService.updateAdminUser(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.adminUsers.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.adminUsers.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteAdminUser = async (req, res) => {
            try {
                await this.adminUserService.deleteAdminUser(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.adminUsers.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.adminUsers.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getAdminUsers = async (req, res) => {
            try {
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const result = await this.adminUserService.getAllAdminUsers(page, limit);
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, result.pagination, messages_1.messages.adminUsers.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.adminUsers.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAdminUserById = async (req, res) => {
            try {
                const adminUser = await this.adminUserService.getAdminUserById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, adminUser, messages_1.messages.adminUsers.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.adminUsers.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.AdminUserController = AdminUserController;
exports.AdminUserController = AdminUserController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IAdminUserService")),
    __metadata("design:paramtypes", [Object])
], AdminUserController);
//# sourceMappingURL=admin-user.controller.js.map