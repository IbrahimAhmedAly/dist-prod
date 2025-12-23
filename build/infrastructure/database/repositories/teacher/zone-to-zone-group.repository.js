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
exports.ZoneToZoneGroupRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let ZoneToZoneGroupRepository = class ZoneToZoneGroupRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("zoneToZoneGroup");
    }
    async createZoneToZoneGroup(data) {
        try {
            await this.prisma.$transaction(async (tx) => {
                // Convert single mapping to array for unified processing
                const mappings = Array.isArray(data) ? data : [data];
                // Process each mapping
                for (const mapping of mappings) {
                    const { zoneGroupId, zoneIds } = mapping;
                    // Create a new assignment group
                    const assignmentGroup = await tx.zoneAssignmentGroup.create({
                        data: {
                            zoneGroupId,
                        },
                    });
                    // Create records for each zone-zoneGroup relation with the assignment group
                    await tx.zoneToZoneGroup.createMany({
                        data: zoneIds.map((zoneId) => ({
                            zoneId,
                            zoneGroupId,
                            assignmentGroupId: assignmentGroup.id,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createZoneToZoneGroup", error);
        }
    }
    async updateZoneToZoneGroup(zoneGroupId, data) {
        try {
            const { zoneIds } = data;
            await this.prisma.$transaction(async (tx) => {
                // Find all assignment groups for this zone group
                const assignmentGroups = await tx.zoneAssignmentGroup.findMany({
                    where: { zoneGroupId },
                });
                // Delete all zone-to-zone-group mappings for these assignment groups
                for (const group of assignmentGroups) {
                    await tx.zoneToZoneGroup.deleteMany({
                        where: { assignmentGroupId: group.id },
                    });
                }
                // Delete the assignment groups themselves
                await tx.zoneAssignmentGroup.deleteMany({
                    where: { zoneGroupId },
                });
                // If new zoneIds are provided, create a new assignment group and mappings
                if (zoneIds && zoneIds.length > 0) {
                    const newAssignmentGroup = await tx.zoneAssignmentGroup.create({
                        data: {
                            zoneGroupId,
                        },
                    });
                    await tx.zoneToZoneGroup.createMany({
                        data: zoneIds.map((zoneId) => ({
                            zoneId,
                            zoneGroupId,
                            assignmentGroupId: newAssignmentGroup.id,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("updateZoneToZoneGroup", error);
        }
    }
    async getByAssignmentGroupId(assignmentGroupId) {
        try {
            return await this.prisma.zoneToZoneGroup.findMany({
                where: { assignmentGroupId },
                include: {
                    zone: {
                        include: {
                            translations: true,
                        },
                    },
                    zoneGroup: {
                        include: {
                            translations: true,
                        },
                    },
                    assignmentGroup: true,
                },
            });
        }
        catch (error) {
            this.handleError("getByAssignmentGroupId", error);
        }
    }
    async getAssignmentGroups(params) {
        try {
            const { page = 1, limit = 10, orderBy = { createdAt: "desc" }, filters = {}, } = params || {};
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Find all assignment groups with their zone groups and zone mappings
            const [total, assignmentGroups] = await Promise.all([
                this.prisma.zoneAssignmentGroup.count({
                    where: filters,
                }),
                this.prisma.zoneAssignmentGroup.findMany({
                    where: filters,
                    skip,
                    take,
                    orderBy,
                    include: {
                        zoneGroup: {
                            include: {
                                translations: true,
                            },
                        },
                        assignments: {
                            include: {
                                zone: {
                                    include: {
                                        translations: true,
                                    },
                                },
                            },
                        },
                    },
                }),
            ]);
            const totalPages = Math.ceil(total / Number(limit));
            return {
                items: assignmentGroups,
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages,
                hasNextPage: Number(page) < totalPages,
                hasPreviousPage: Number(page) > 1,
            };
        }
        catch (error) {
            this.handleError("getAssignmentGroups", error);
        }
    }
    async deleteZoneAssignment(assignmentGroupId) {
        try {
            await this.prisma.zoneAssignmentGroup.delete({
                where: { id: assignmentGroupId },
            });
        }
        catch (error) {
            this.handleError("deleteZoneAssignment", error);
        }
    }
    // Override findAll to include zone, zoneGroup, and assignmentGroup
    async findAll(params) {
        try {
            const { page = 1, limit = 10, orderBy, filters = {}, include = {
                zone: { include: { translations: true } },
                zoneGroup: { include: { translations: true } },
                assignmentGroup: true,
            }, } = params || {};
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            let whereClause = Object.assign({}, filters);
            const orderByClause = this.prepareOrderByClause(orderBy);
            const includeClause = include || {};
            const [total, items] = await Promise.all([
                this.model.count({ where: whereClause }),
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderByClause,
                    include: includeClause,
                }),
            ]);
            const totalPages = Math.ceil(total / Number(limit));
            return {
                items: items,
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages,
                hasNextPage: Number(page) < totalPages,
                hasPreviousPage: Number(page) > 1,
            };
        }
        catch (error) {
            this.handleError("findAll", error);
        }
    }
    // Override findById to include zone, zoneGroup, and assignmentGroup
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    zone: { include: { translations: true } },
                    zoneGroup: { include: { translations: true } },
                    assignmentGroup: true,
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
};
exports.ZoneToZoneGroupRepository = ZoneToZoneGroupRepository;
exports.ZoneToZoneGroupRepository = ZoneToZoneGroupRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ZoneToZoneGroupRepository);
//# sourceMappingURL=zone-to-zone-group.repository.js.map