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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.POSEffectiveUserService = void 0;
// File: @/domain/services/pos/pos-effective-user.service.ts
const tsyringe_1 = require("tsyringe");
const pos_effective_user_repository_1 = require("@/infrastructure/database/repositories/pos/pos-effective-user.repository");
const pos_repository_1 = require("@/infrastructure/database/repositories/pos/pos.repository");
const employee_repository_1 = require("@/infrastructure/database/repositories/admin/employee.repository");
const pos_effective_user_mapper_1 = require("@/domain/mappers/pos/pos-effective-user.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const pagination_helper_1 = require("@/utils/helpers/pagination.helper");
let POSEffectiveUserService = class POSEffectiveUserService {
    constructor(posEffectiveUserRepository, posRepository, employeeRepository) {
        this.posEffectiveUserRepository = posEffectiveUserRepository;
        this.posRepository = posRepository;
        this.employeeRepository = employeeRepository;
    }
    // Helper method to hash password
    async hashPassword(password) {
        return await bcryptjs_1.default.hash(password, 12);
    }
    async createEffectiveUser(data) {
        // Validate employee exists
        const employee = await this.employeeRepository.findById(data.employeeId);
        if (!employee) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.employeeNotFound);
        }
        // Validate POS exists
        const pos = await this.posRepository.findById(data.posId);
        if (!pos) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.posNotFound);
        }
        // Check if email or username already exists
        const existingCheck = await this.posEffectiveUserRepository.checkExistingUser({
            email: data.email,
            username: data.username,
        });
        if (existingCheck.exists) {
            const field = existingCheck.field === "email" ? "email" : "username";
            throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.posEffectiveUser.errors[`${field}AlreadyExists`]);
        }
        // Hash password
        const hashedPassword = await this.hashPassword(data.password);
        // Create effective user
        await this.posEffectiveUserRepository.createEffectiveUser(Object.assign(Object.assign({}, data), { hashedPassword }));
    }
    async updateEffectiveUser(id, data) {
        // Check if user exists
        const user = await this.posEffectiveUserRepository.findById(id);
        if (!user) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.notFound);
        }
        // Validate passwords if provided
        if (data.password) {
            if (!data.confirmPassword) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.posEffectiveUser.errors.confirmPasswordRequired);
            }
            if (data.password !== data.confirmPassword) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.posEffectiveUser.errors.passwordsDoNotMatch);
            }
        }
        // Validate employee if provided
        if (data.employeeId) {
            const employee = await this.employeeRepository.findById(data.employeeId);
            if (!employee) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.employeeNotFound);
            }
        }
        // Validate POS if provided
        if (data.posId) {
            const pos = await this.posRepository.findById(data.posId);
            if (!pos) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.posNotFound);
            }
        }
        // Check if email or username already exists
        if (data.email || data.username) {
            const existingCheck = await this.posEffectiveUserRepository.checkExistingUser({
                email: data.email,
                username: data.username,
                id: id, // Exclude current user from check
            });
            if (existingCheck.exists) {
                const field = existingCheck.field === "email" ? "email" : "username";
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.posEffectiveUser.errors[`${field}AlreadyExists`]);
            }
        }
        // Hash password if provided
        let hashedPassword;
        if (data.password) {
            hashedPassword = await this.hashPassword(data.password);
        }
        // Update user
        await this.posEffectiveUserRepository.updateEffectiveUser(id, Object.assign(Object.assign({}, data), { hashedPassword }));
    }
    async deleteEffectiveUser(id) {
        // Check if user exists
        const user = await this.posEffectiveUserRepository.findById(id);
        if (!user) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.notFound);
        }
        // Soft delete user
        await this.posEffectiveUserRepository.delete(id);
    }
    async getEffectiveUserById(id) {
        const user = await this.posEffectiveUserRepository.findById(id);
        if (!user) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.posEffectiveUser.errors.notFound);
        }
        return pos_effective_user_mapper_1.POSEffectiveUserMapper.toDetailDto(user);
    }
    async getAllEffectiveUsers(params) {
        const [users, total] = await this.posEffectiveUserRepository.findAllWithRelations(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        const mappedItems = pos_effective_user_mapper_1.POSEffectiveUserMapper.toListItemDtoArray(users);
        return (0, pagination_helper_1.createPaginatedResult)(mappedItems, total, page, limit);
    }
};
exports.POSEffectiveUserService = POSEffectiveUserService;
exports.POSEffectiveUserService = POSEffectiveUserService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("POSEffectiveUserRepository")),
    __param(1, (0, tsyringe_1.inject)("POSRepository")),
    __param(2, (0, tsyringe_1.inject)("EmployeeRepository")),
    __metadata("design:paramtypes", [pos_effective_user_repository_1.POSEffectiveUserRepository,
        pos_repository_1.POSRepository,
        employee_repository_1.EmployeeRepository])
], POSEffectiveUserService);
//# sourceMappingURL=pos-effective-user.service.js.map