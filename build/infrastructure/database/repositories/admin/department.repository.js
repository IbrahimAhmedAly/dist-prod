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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepartmentRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const department_mapper_1 = require("@/domain/mappers/department.mapper");
let DepartmentRepository = class DepartmentRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("department");
    }
    async createDepartment(data) {
        try {
            return await this.model.create({
                data,
            });
        }
        catch (error) {
            this.handleError("createDepartment", error);
        }
    }
    async updateDepartment(id, data) {
        try {
            return await this.model.update({
                where: { id },
                data,
            });
        }
        catch (error) {
            this.handleError("updateDepartment", error);
        }
    }
    async getAllDepartments() {
        try {
            const departments = await this.prisma.department.findMany({
                include: {
                    organization: {
                        select: {
                            id: true,
                            legalName: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
            return department_mapper_1.DepartmentMapper.toDtoList(departments);
        }
        catch (error) {
            this.handleError("getAllDepartments", error);
        }
    }
    async findByOrganizationId(organizationId) {
        try {
            return await this.model.findMany({
                where: { organizationId },
                orderBy: {
                    createdAt: "desc",
                },
            });
        }
        catch (error) {
            this.handleError("findByOrganizationId", error);
        }
    }
};
exports.DepartmentRepository = DepartmentRepository;
exports.DepartmentRepository = DepartmentRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], DepartmentRepository);
//# sourceMappingURL=department.repository.js.map