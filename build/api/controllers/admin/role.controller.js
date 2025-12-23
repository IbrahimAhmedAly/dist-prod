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
exports.RoleController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let RoleController = class RoleController {
    constructor(roleService) {
        this.roleService = roleService;
        this.createRole = async (req, res) => {
            try {
                const role = await this.roleService.createRole(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, role, "Role created successfully", 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to create role", 500, undefined, error);
                }
            }
        };
        this.updateRole = async (req, res) => {
            try {
                const role = await this.roleService.updateRole(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, role, "Role updated successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to update role", 500, undefined, error);
                }
            }
        };
        this.deleteRole = async (req, res) => {
            try {
                await this.roleService.deleteRole(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, "Role deleted successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to delete role", 500, undefined, error);
                }
            }
        };
        this.getRoles = async (req, res) => {
            try {
                const { page, limit, search, orderBy, order } = req.query;
                // Convert order to SortOrder type
                const orderDirection = (order === null || order === void 0 ? void 0 : order.toLowerCase()) === "desc"
                    ? "desc"
                    : "asc";
                const result = await this.roleService.getAllRoles({
                    page: Number(page) || 1,
                    limit: Number(limit) || 10,
                    search: search,
                    searchFields: ["name"],
                    orderBy: orderBy
                        ? {
                            [orderBy]: orderDirection,
                        }
                        : undefined,
                });
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, "Roles retrieved successfully");
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve roles", 500, undefined, error);
            }
        };
        this.getRoleById = async (req, res) => {
            try {
                const role = await this.roleService.getRoleById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, role, "Role retrieved successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve role", 500, undefined, error);
                }
            }
        };
        this.getRolePermissions = async (req, res) => {
            try {
                const role = await this.roleService.getRolePermissions(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, role, "Role permissions retrieved successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve role permissions", 500, undefined, error);
                }
            }
        };
    }
};
exports.RoleController = RoleController;
exports.RoleController = RoleController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IRoleService")),
    __metadata("design:paramtypes", [Object])
], RoleController);
//# sourceMappingURL=role.controller.js.map