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
exports.EmployeeService = void 0;
const tsyringe_1 = require("tsyringe");
const employee_repository_1 = require("@/infrastructure/database/repositories/admin/employee.repository");
const department_repository_1 = require("@/infrastructure/database/repositories/admin/department.repository");
const job_title_repository_1 = require("@/infrastructure/database/repositories/admin/job-title.repository");
const role_repository_1 = require("@/infrastructure/database/repositories/admin/role.repository");
const work_shift_repository_1 = require("@/infrastructure/database/repositories/admin/work-shift.repository");
const contract_type_repository_1 = require("@/infrastructure/database/repositories/admin/contract-type.repository");
const branch_repository_1 = require("@/infrastructure/database/repositories/admin/branch.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const employee_mapper_1 = require("@/domain/mappers/employee.mapper");
let EmployeeService = class EmployeeService {
    constructor(employeeRepository, departmentRepository, jobTitleRepository, roleRepository, workShiftRepository, contractTypeRepository, branchRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.jobTitleRepository = jobTitleRepository;
        this.roleRepository = roleRepository;
        this.workShiftRepository = workShiftRepository;
        this.contractTypeRepository = contractTypeRepository;
        this.branchRepository = branchRepository;
    }
    async validateRelations(data) {
        var _a, _b, _c, _d, _e, _f, _g;
        // Check if this is a wages employee - if so, skip relation validation for missing fields
        const isWages = ((_a = data.personalInfo) === null || _a === void 0 ? void 0 : _a.isWages) === true;
        // Only validate departmentId if it exists (not required for wages employees)
        if ((_b = data.personalInfo) === null || _b === void 0 ? void 0 : _b.departmentId) {
            const department = await this.departmentRepository.findById(data.personalInfo.departmentId);
            if (!department) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.departmentNotFound);
            }
        }
        // Only validate branchId if it exists
        if ((_c = data.personalInfo) === null || _c === void 0 ? void 0 : _c.branchId) {
            const branch = await this.branchRepository.findById(data.personalInfo.branchId);
            if (!branch) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.branchNotFound);
            }
        }
        // Only validate job-related IDs if they exist (not required for wages employees)
        if ((_d = data.jobInfo) === null || _d === void 0 ? void 0 : _d.jobTitleId) {
            const jobTitle = await this.jobTitleRepository.findById(data.jobInfo.jobTitleId);
            if (!jobTitle) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.jobTitleNotFound);
            }
        }
        if ((_e = data.jobInfo) === null || _e === void 0 ? void 0 : _e.roleId) {
            const role = await this.roleRepository.findById(data.jobInfo.roleId);
            if (!role) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.roleNotFound);
            }
        }
        if ((_f = data.jobInfo) === null || _f === void 0 ? void 0 : _f.workShiftId) {
            const workShift = await this.workShiftRepository.findById(data.jobInfo.workShiftId);
            if (!workShift) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.workShiftNotFound);
            }
        }
        if ((_g = data.jobInfo) === null || _g === void 0 ? void 0 : _g.contractTypeId) {
            const contractType = await this.contractTypeRepository.findById(data.jobInfo.contractTypeId);
            if (!contractType) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.contractTypeNotFound);
            }
        }
    }
    async createEmployee(data) {
        var _a, _b, _c;
        await this.validateRelations(data);
        const isWages = ((_a = data.personalInfo) === null || _a === void 0 ? void 0 : _a.isWages) === true;
        // Only check email uniqueness if email is provided
        if ((_b = data.personalInfo) === null || _b === void 0 ? void 0 : _b.email) {
            const existingEmail = await this.employeeRepository.findByEmail(data.personalInfo.email);
            if (existingEmail) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.employees.errors.emailExists);
            }
        }
        // Only check civilId uniqueness if civilId is provided
        if ((_c = data.personalInfo) === null || _c === void 0 ? void 0 : _c.civilId) {
            const existingCivilId = await this.employeeRepository.findByCivilId(data.personalInfo.civilId);
            if (existingCivilId) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.employees.errors.civilIdExists);
            }
        }
        const employee = await this.employeeRepository.createEmployee(data);
        if (!employee) {
            throw ApplicationError_1.ApplicationError.Internal(messages_1.messages.employees.errors.createFailed);
        }
    }
    async updateEmployee(id, data) {
        var _a, _b;
        const existingEmployee = await this.employeeRepository.findById(id);
        if (!existingEmployee) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.notFound);
        }
        await this.validateRelations(data);
        // Only check email uniqueness if email is provided and different
        if (((_a = data.personalInfo) === null || _a === void 0 ? void 0 : _a.email) &&
            data.personalInfo.email !== existingEmployee.email) {
            const emailExists = await this.employeeRepository.findByEmail(data.personalInfo.email);
            if (emailExists) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.employees.errors.emailExists);
            }
        }
        // Only check civilId uniqueness if civilId is provided and different
        if (((_b = data.personalInfo) === null || _b === void 0 ? void 0 : _b.civilId) &&
            data.personalInfo.civilId !== existingEmployee.civilId) {
            const civilIdExists = await this.employeeRepository.findByCivilId(data.personalInfo.civilId);
            if (civilIdExists) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.employees.errors.civilIdExists);
            }
        }
        const updatedEmployee = await this.employeeRepository.updateEmployee(id, data);
        if (!updatedEmployee) {
            throw ApplicationError_1.ApplicationError.Internal(messages_1.messages.employees.errors.updateFailed);
        }
    }
    async deleteEmployee(id) {
        const employee = await this.employeeRepository.findById(id);
        if (!employee) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.notFound);
        }
        await this.employeeRepository.softDelete(id, employee);
    }
    async getEmployeeById(id) {
        const employee = await this.employeeRepository.findById(id);
        if (!employee) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.employees.errors.notFound);
        }
        return employee_mapper_1.EmployeeMapper.toDetailDto(employee);
    }
    async getAllEmployees(params) {
        const [employees, total] = await this.employeeRepository.getAllEmployees(params);
        const { page = 1, limit = 10 } = params;
        return {
            data: employee_mapper_1.EmployeeMapper.toListDtoArray(employees),
            pagination: {
                page,
                limit,
                totalItems: total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async getFilteredEmployees(params) {
        const [employees, total] = await this.employeeRepository.getFilteredEmployees({
            page: Number(params.page || 1),
            limit: Number(params.limit || 10),
            search: params.search,
            type: params.type,
        });
        return {
            data: employees.map((emp) => {
                var _a;
                return ({
                    id: emp.id,
                    name: emp.name,
                    employeeId: emp.employeeId,
                    type: emp.type,
                    departmentName: (_a = emp.department) === null || _a === void 0 ? void 0 : _a.name,
                });
            }),
            pagination: {
                page: Number(params.page || 1),
                limit: Number(params.limit || 10),
                totalItems: total,
                totalPages: Math.ceil(total / Number(params.limit || 10)),
            },
        };
    }
};
exports.EmployeeService = EmployeeService;
exports.EmployeeService = EmployeeService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("EmployeeRepository")),
    __param(1, (0, tsyringe_1.inject)("DepartmentRepository")),
    __param(2, (0, tsyringe_1.inject)("JobTitleRepository")),
    __param(3, (0, tsyringe_1.inject)("RoleRepository")),
    __param(4, (0, tsyringe_1.inject)("WorkShiftRepository")),
    __param(5, (0, tsyringe_1.inject)("ContractTypeRepository")),
    __param(6, (0, tsyringe_1.inject)("BranchRepository")),
    __metadata("design:paramtypes", [employee_repository_1.EmployeeRepository,
        department_repository_1.DepartmentRepository,
        job_title_repository_1.JobTitleRepository,
        role_repository_1.RoleRepository,
        work_shift_repository_1.WorkShiftRepository,
        contract_type_repository_1.ContractTypeRepository,
        branch_repository_1.BranchRepository])
], EmployeeService);
//# sourceMappingURL=employee.service.js.map