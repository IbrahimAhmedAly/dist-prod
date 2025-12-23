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
exports.AdminUserService = void 0;
const tsyringe_1 = require("tsyringe");
const admin_user_repository_1 = require("@/infrastructure/database/repositories/admin/admin-user.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const admin_user_mapper_1 = require("@/domain/mappers/admin-user.mapper");
let AdminUserService = class AdminUserService {
    constructor(adminUserRepository) {
        this.adminUserRepository = adminUserRepository;
    }
    async createAdminUser(data) {
        try {
            // Check if email already exists
            const existingUser = await this.adminUserRepository.findByEmail(data.email);
            if (existingUser) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.adminUsers.errors.emailExists);
            }
            // Create admin user
            await this.adminUserRepository.createAdminUser(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.adminUsers.errors.createFailed);
        }
    }
    async updateAdminUser(id, data) {
        try {
            // Check if admin user exists
            const exists = await this.adminUserRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.adminUsers.errors.notFound);
            }
            // Check if email is being updated and already exists
            if (data.email && data.email !== exists.email) {
                const existingUser = await this.adminUserRepository.findByEmail(data.email);
                if (existingUser) {
                    throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.adminUsers.errors.emailExists);
                }
            }
            // Update admin user
            await this.adminUserRepository.updateAdminUser(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.adminUsers.errors.updateFailed);
        }
    }
    async deleteAdminUser(id) {
        try {
            const exists = await this.adminUserRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.adminUsers.errors.notFound);
            }
            await this.adminUserRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.adminUsers.errors.deleteFailed);
        }
    }
    async getAllAdminUsers(page = 1, limit = 10) {
        try {
            // Set up params for findAll
            const params = {
                page,
                limit,
                include: {
                    role: true,
                },
            };
            // Get paginated admin users
            const result = await this.adminUserRepository.findAll(params);
            // If no admin users found, return empty array with pagination
            if (result.items.length === 0) {
                return {
                    items: [],
                    pagination: {
                        page: result.page,
                        limit: result.limit,
                        totalItems: result.total,
                        totalPages: result.totalPages,
                    },
                };
            }
            // Get all role IDs
            const roleIds = result.items.map((user) => user.roleId);
            // Get roles
            const rolesMap = await this.adminUserRepository.getRoles(roleIds);
            // Map entities to DTOs with roles
            const adminUsers = admin_user_mapper_1.AdminUserMapper.toDtoList(result.items, rolesMap);
            return {
                items: adminUsers,
                pagination: {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                },
            };
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.adminUsers.errors.retrieveFailed);
        }
    }
    async getAdminUserById(id) {
        try {
            const adminUser = await this.adminUserRepository.findById(id, {
                include: {
                    role: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            if (!adminUser) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.adminUsers.errors.notFound);
            }
            const role = adminUser.role
                ? { id: adminUser.role.id, name: adminUser.role.name }
                : undefined;
            return admin_user_mapper_1.AdminUserMapper.toDto(adminUser, role);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.adminUsers.errors.retrieveFailed);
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
exports.AdminUserService = AdminUserService;
exports.AdminUserService = AdminUserService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("AdminUserRepository")),
    __metadata("design:paramtypes", [admin_user_repository_1.AdminUserRepository])
], AdminUserService);
//# sourceMappingURL=admin-user.service.js.map