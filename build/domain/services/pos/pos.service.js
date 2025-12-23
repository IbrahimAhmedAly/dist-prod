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
exports.POSService = void 0;
const tsyringe_1 = require("tsyringe");
const pos_repository_1 = require("@/infrastructure/database/repositories/pos/pos.repository");
const branch_repository_1 = require("@/infrastructure/database/repositories/admin/branch.repository");
const employee_repository_1 = require("@/infrastructure/database/repositories/admin/employee.repository");
const pos_mapper_1 = require("@/domain/mappers/pos/pos.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let POSService = class POSService {
    constructor(posRepository, branchRepository, employeeRepository) {
        this.posRepository = posRepository;
        this.branchRepository = branchRepository;
        this.employeeRepository = employeeRepository;
    }
    async createPOS(data) {
        // Validate branch exists
        const branch = await this.branchRepository.findById(data.branchId);
        if (!branch) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.branchNotFound);
        }
        // Validate employee IDs exist
        for (const emp of data.employees) {
            const employee = await this.employeeRepository.findById(emp.employeeId);
            if (!employee) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.employeeNotFound);
            }
        }
        // Phone number format is already validated by Zod schema
        // Create POS entry
        await this.posRepository.createWithTranslationsAndEmployees(data);
    }
    async updatePOS(id, data) {
        // Check if POS exists
        const pos = await this.posRepository.findById(id);
        if (!pos) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.notFound);
        }
        // Validate branch exists if provided
        if (data.branchId) {
            const branch = await this.branchRepository.findById(data.branchId);
            if (!branch) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.branchNotFound);
            }
        }
        // Phone number format is already validated by Zod schema
        // Validate employees if provided
        if (data.employees) {
            for (const emp of data.employees) {
                const employee = await this.employeeRepository.findById(emp.employeeId);
                if (!employee) {
                    throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.employeeNotFound);
                }
            }
        }
        // Update POS
        await this.posRepository.updateWithTranslationsAndEmployees(id, data);
    }
    async deletePOS(id) {
        // Check if POS exists
        const pos = await this.posRepository.findById(id);
        if (!pos) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.notFound);
        }
        // Soft delete POS
        await this.posRepository.delete(id);
    }
    async getPOSById(id, lang = "en") {
        const pos = await this.posRepository.findById(id);
        if (!pos) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.notFound);
        }
        return pos_mapper_1.POSMapper.toDetailDto(pos, lang);
    }
    async getAllPOS(params) {
        const [posList, total] = await this.posRepository.findAllWithRelations(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        const lang = params.lang || "en";
        return {
            items: pos_mapper_1.POSMapper.toListItemDtoArray(posList, lang),
            page: Number(page),
            limit: Number(limit),
            total,
            totalPages: Math.ceil(total / Number(limit)),
            hasNextPage: Number(page) < Math.ceil(total / Number(limit)),
            hasPreviousPage: Number(page) > 1,
        };
    }
    async getPOSEmployees(posId, lang = "en") {
        const pos = await this.posRepository.findPOSWithEmployees(posId, lang);
        if (!pos) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.pos.errors.notFound);
        }
        // Map to DTO
        return pos_mapper_1.POSMapper.toEmployeesListDto(pos, lang);
    }
};
exports.POSService = POSService;
exports.POSService = POSService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("POSRepository")),
    __param(1, (0, tsyringe_1.inject)("BranchRepository")),
    __param(2, (0, tsyringe_1.inject)("EmployeeRepository")),
    __metadata("design:paramtypes", [pos_repository_1.POSRepository,
        branch_repository_1.BranchRepository,
        employee_repository_1.EmployeeRepository])
], POSService);
//# sourceMappingURL=pos.service.js.map