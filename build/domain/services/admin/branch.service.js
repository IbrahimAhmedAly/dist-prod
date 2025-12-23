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
exports.BranchService = void 0;
const tsyringe_1 = require("tsyringe");
const branch_repository_1 = require("@/infrastructure/database/repositories/admin/branch.repository");
const organization_repository_1 = require("@/infrastructure/database/repositories/admin/organization.repository");
const employee_repository_1 = require("@/infrastructure/database/repositories/admin/employee.repository");
const work_shift_repository_1 = require("@/infrastructure/database/repositories/admin/work-shift.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const branch_mapper_1 = require("@/domain/mappers/branch.mapper");
let BranchService = class BranchService {
    constructor(branchRepository, organizationRepository, employeeRepository, workShiftRepository) {
        this.branchRepository = branchRepository;
        this.organizationRepository = organizationRepository;
        this.employeeRepository = employeeRepository;
        this.workShiftRepository = workShiftRepository;
    }
    async createBranch(data) {
        const organization = await this.organizationRepository.findById(data.organizationId);
        if (!organization) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.organizationNotFound);
        }
        if (data.managerId) {
            const manager = await this.employeeRepository.findById(data.managerId);
            if (!manager) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.managerNotFound);
            }
        }
        const workShift = await this.workShiftRepository.findById(data.workShiftId);
        if (!workShift) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.workShiftNotFound);
        }
        if (data.gates.length !== data.noOfGates) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.branches.errors.gatesCountMismatch);
        }
        await this.branchRepository.createBranchWithGates(data);
    }
    async updateBranch(id, data) {
        const exists = await this.branchRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.notFound);
        }
        if (data.organizationId) {
            const organization = await this.organizationRepository.findById(data.organizationId);
            if (!organization) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.organizationNotFound);
            }
        }
        if (data.workShiftId) {
            const workShift = await this.workShiftRepository.findById(data.workShiftId);
            if (!workShift) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.workShiftNotFound);
            }
        }
        if (data.noOfGates && data.gates && data.gates.length !== data.noOfGates) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.branches.errors.gatesCountMismatch);
        }
        await this.branchRepository.updateBranchWithGates(id, data);
    }
    async deleteBranch(id) {
        const exists = await this.branchRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.branches.errors.notFound);
        }
        await this.branchRepository.delete(id);
    }
    async getAllBranches() {
        const [branches, gates] = await this.branchRepository.getAllBranchesWithGates();
        const gatesMap = this.createGatesMap(gates);
        return branch_mapper_1.BranchMapper.toDtoList(branches, gatesMap);
    }
    createGatesMap(gates) {
        return gates.reduce((acc, gate) => {
            if (!acc[gate.branchId]) {
                acc[gate.branchId] = [];
            }
            acc[gate.branchId].push(gate);
            return acc;
        }, {});
    }
};
exports.BranchService = BranchService;
exports.BranchService = BranchService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("BranchRepository")),
    __param(1, (0, tsyringe_1.inject)("OrganizationRepository")),
    __param(2, (0, tsyringe_1.inject)("EmployeeRepository")),
    __param(3, (0, tsyringe_1.inject)("WorkShiftRepository")),
    __metadata("design:paramtypes", [branch_repository_1.BranchRepository,
        organization_repository_1.OrganizationRepository,
        employee_repository_1.EmployeeRepository,
        work_shift_repository_1.WorkShiftRepository])
], BranchService);
//# sourceMappingURL=branch.service.js.map