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
exports.RoleService = void 0;
const tsyringe_1 = require("tsyringe");
const role_repository_1 = require("@/infrastructure/database/repositories/admin/role.repository");
const module_repository_1 = require("@/infrastructure/database/repositories/module.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let RoleService = class RoleService {
    constructor(roleRepository, moduleRepository) {
        this.roleRepository = roleRepository;
        this.moduleRepository = moduleRepository;
    }
    async createRole(data) {
        // Check for existing role
        const exists = await this.roleRepository.exists({
            name: data.name,
        });
        if (exists) {
            throw ApplicationError_1.ApplicationError.BadRequest(`Role with name ${data.name} already exists in this platform`);
        }
        // Check if all modules exist
        for (const permission of data.permissions) {
            const moduleExists = await this.moduleRepository.findById(permission.moduleId);
            if (!moduleExists) {
                throw ApplicationError_1.ApplicationError.BadRequest(`Module with id ${permission.moduleId} does not exist`);
            }
        }
        // Use the specialized create method
        return await this.roleRepository.createRole(data);
    }
    async updateRole(id, data) {
        const role = await this.roleRepository.findById(id);
        if (!role) {
            throw ApplicationError_1.ApplicationError.NotFound("Role not found");
        }
        if (data.permissions) {
            // Validate modules
            for (const permission of data.permissions) {
                const moduleExists = await this.moduleRepository.findById(permission.moduleId);
                if (!moduleExists) {
                    throw ApplicationError_1.ApplicationError.BadRequest(`Module with id ${permission.moduleId} does not exist`);
                }
            }
        }
        // Use the specialized update method instead of the base one
        return await this.roleRepository.updateRole(id, data);
    }
    async deleteRole(id) {
        const role = await this.roleRepository.findById(id);
        if (!role) {
            throw ApplicationError_1.ApplicationError.NotFound("Role not found");
        }
        await this.roleRepository.delete(id);
    }
    async getRoleById(id) {
        const role = await this.roleRepository.findWithPermissions(id);
        if (!role) {
            throw ApplicationError_1.ApplicationError.NotFound("Role not found");
        }
        return role;
    }
    async getAllRoles(params) {
        return this.roleRepository.getAllRoles(params);
    }
    async getRolePermissions(id) {
        return this.getRoleById(id);
    }
};
exports.RoleService = RoleService;
exports.RoleService = RoleService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("RoleRepository")),
    __param(1, (0, tsyringe_1.inject)("ModuleRepository")),
    __metadata("design:paramtypes", [role_repository_1.RoleRepository,
        module_repository_1.ModuleRepository])
], RoleService);
//# sourceMappingURL=role.service.js.map