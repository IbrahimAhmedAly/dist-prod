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
exports.SupervisorService = void 0;
const tsyringe_1 = require("tsyringe");
const supervisor_repository_1 = require("@/infrastructure/database/repositories/program/supervisor.repository");
const supervisor_type_repository_1 = require("@/infrastructure/database/repositories/program/supervisor-type.repository");
const employee_repository_1 = require("@/infrastructure/database/repositories/admin/employee.repository");
const supervisor_mapper_1 = require("@/domain/mappers/program/supervisor.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const pagination_helper_1 = require("@/utils/helpers/pagination.helper");
let SupervisorService = class SupervisorService {
    constructor(supervisorRepository, supervisorTypeRepository, employeeRepository) {
        this.supervisorRepository = supervisorRepository;
        this.supervisorTypeRepository = supervisorTypeRepository;
        this.employeeRepository = employeeRepository;
    }
    async createSupervisor(data) {
        // Validate employee exists
        const employee = await this.employeeRepository.findById(data.employeeId);
        if (!employee) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisor.errors.employeeNotFound);
        }
        // Validate supervisor type exists
        const supervisorType = await this.supervisorTypeRepository.findById(data.supervisorTypeId);
        if (!supervisorType) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisor.errors.supervisorTypeNotFound);
        }
        // Check if a supervisor record already exists for this employee and type
        const existingSupervisor = await this.supervisorRepository.checkExistingSupervisor({
            employeeId: data.employeeId,
            supervisorTypeId: data.supervisorTypeId,
        });
        if (existingSupervisor) {
            throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.supervisor.errors.alreadyExists);
        }
        // Create supervisor
        const id = await this.supervisorRepository.createSupervisor(data);
        return id;
    }
    async updateSupervisor(id, data) {
        // Check if supervisor exists
        const supervisor = await this.supervisorRepository.findById(id);
        if (!supervisor) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisor.errors.notFound);
        }
        // Validate employee if provided
        if (data.employeeId) {
            const employee = await this.employeeRepository.findById(data.employeeId);
            if (!employee) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisor.errors.employeeNotFound);
            }
        }
        // Validate supervisor type if provided
        if (data.supervisorTypeId) {
            const supervisorType = await this.supervisorTypeRepository.findById(data.supervisorTypeId);
            if (!supervisorType) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisor.errors.supervisorTypeNotFound);
            }
        }
        // Check for existing assignment if both employee and type are being updated
        if (data.employeeId && data.supervisorTypeId) {
            const existingSupervisor = await this.supervisorRepository.checkExistingSupervisor({
                employeeId: data.employeeId,
                supervisorTypeId: data.supervisorTypeId,
                id: id, // Exclude current record from check
            });
            if (existingSupervisor) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.supervisor.errors.alreadyExists);
            }
        }
        // Update supervisor
        await this.supervisorRepository.updateSupervisor(id, data);
    }
    async getSupervisorById(id) {
        const supervisor = await this.supervisorRepository.findById(id);
        if (!supervisor) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisor.errors.notFound);
        }
        return supervisor_mapper_1.SupervisorMapper.toDetailDto(supervisor);
    }
    async getAllSupervisors(params) {
        const [supervisors, total] = await this.supervisorRepository.findAllWithRelations(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        const lang = params.lang || "en";
        const mappedItems = supervisor_mapper_1.SupervisorMapper.toListItemDtoArray(supervisors, lang);
        return (0, pagination_helper_1.createPaginatedResult)(mappedItems, total, page, limit);
    }
};
exports.SupervisorService = SupervisorService;
exports.SupervisorService = SupervisorService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("SupervisorRepository")),
    __param(1, (0, tsyringe_1.inject)("SupervisorTypeRepository")),
    __param(2, (0, tsyringe_1.inject)("EmployeeRepository")),
    __metadata("design:paramtypes", [supervisor_repository_1.SupervisorRepository,
        supervisor_type_repository_1.SupervisorTypeRepository,
        employee_repository_1.EmployeeRepository])
], SupervisorService);
//# sourceMappingURL=supervisor.service.js.map