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
exports.DepartmentService = void 0;
const tsyringe_1 = require("tsyringe");
const department_repository_1 = require("@/infrastructure/database/repositories/admin/department.repository");
const organization_repository_1 = require("@/infrastructure/database/repositories/admin/organization.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let DepartmentService = class DepartmentService {
    constructor(departmentRepository, organizationRepository) {
        this.departmentRepository = departmentRepository;
        this.organizationRepository = organizationRepository;
    }
    async createDepartment(data) {
        const organization = await this.organizationRepository.findById(data.organizationId);
        if (!organization) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.departments.errors.organizationNotFound);
        }
        return this.departmentRepository.createDepartment(data);
    }
    async updateDepartment(id, data) {
        const exists = await this.departmentRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.departments.errors.notFound);
        }
        if (data.organizationId) {
            const organization = await this.organizationRepository.findById(data.organizationId);
            if (!organization) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.departments.errors.organizationNotFound);
            }
        }
        return this.departmentRepository.updateDepartment(id, data);
    }
    async deleteDepartment(id) {
        const exists = await this.departmentRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.departments.errors.notFound);
        }
        await this.departmentRepository.delete(id);
    }
    async getAllDepartments() {
        return this.departmentRepository.getAllDepartments();
    }
};
exports.DepartmentService = DepartmentService;
exports.DepartmentService = DepartmentService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("DepartmentRepository")),
    __param(1, (0, tsyringe_1.inject)("OrganizationRepository")),
    __metadata("design:paramtypes", [department_repository_1.DepartmentRepository,
        organization_repository_1.OrganizationRepository])
], DepartmentService);
//# sourceMappingURL=department.service.js.map