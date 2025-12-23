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
exports.SupervisorRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("@/infrastructure/database/repositories/BaseRepository");
let SupervisorRepository = class SupervisorRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("supervisor");
    }
    async createSupervisor(data) {
        try {
            const result = await this.model.create({
                data: {
                    employeeId: data.employeeId,
                    supervisorTypeId: data.supervisorTypeId,
                    numberOfStudents: data.numberOfStudents || 0,
                    isActive: true,
                },
            });
            return result.id;
        }
        catch (error) {
            this.handleError("createSupervisor", error);
        }
    }
    async updateSupervisor(id, data) {
        try {
            await this.model.update({
                where: { id },
                data: Object.assign(Object.assign(Object.assign(Object.assign({}, (data.employeeId && { employeeId: data.employeeId })), (data.supervisorTypeId && {
                    supervisorTypeId: data.supervisorTypeId,
                })), (data.numberOfStudents !== undefined && {
                    numberOfStudents: data.numberOfStudents,
                })), (data.isActive !== undefined && { isActive: data.isActive })),
            });
        }
        catch (error) {
            this.handleError("updateSupervisor", error);
        }
    }
    async findById(id) {
        try {
            const includeClause = {
                employee: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                supervisorType: {
                    include: {
                        translations: {
                            include: {
                                language: true,
                            },
                        },
                    },
                },
            };
            const result = await this.model.findUnique({
                where: { id },
                include: includeClause,
            });
            return result;
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findAllWithRelations(params) {
        try {
            const { page = 1, limit = 10, search, searchFields = [], filters = {}, orderBy, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where clause
            let whereClause = Object.assign({}, filters);
            if (search) {
                const searchConditions = [];
                // Add employee name search
                searchConditions.push({
                    employee: {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                });
                // Add supervisor type name search
                searchConditions.push({
                    supervisorType: {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                });
                // Add supervisor type translations search
                searchConditions.push({
                    supervisorType: {
                        translations: {
                            some: {
                                name: {
                                    contains: search,
                                    mode: "insensitive",
                                },
                            },
                        },
                    },
                });
                whereClause.OR = searchConditions;
            }
            // Get total count and items
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderBy || { createdAt: "desc" },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        supervisorType: {
                            include: {
                                translations: {
                                    include: {
                                        language: true,
                                    },
                                },
                            },
                        },
                    },
                }),
                this.model.count({ where: whereClause }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("findAllWithRelations", error);
            return [[], 0];
        }
    }
    async checkExistingSupervisor(data) {
        try {
            const { employeeId, supervisorTypeId, id } = data;
            const existingCount = await this.model.count({
                where: Object.assign(Object.assign({ employeeId,
                    supervisorTypeId }, (id && { id: { not: id } })), { isActive: true }),
            });
            return existingCount > 0;
        }
        catch (error) {
            this.handleError("checkExistingSupervisor", error);
            return false;
        }
    }
};
exports.SupervisorRepository = SupervisorRepository;
exports.SupervisorRepository = SupervisorRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], SupervisorRepository);
//# sourceMappingURL=supervisor.repository.js.map