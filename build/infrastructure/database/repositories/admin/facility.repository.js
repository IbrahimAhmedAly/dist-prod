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
exports.FacilityRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let FacilityRepository = class FacilityRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("facility");
    }
    async createFacility(data, branchIds, translations) {
        try {
            await this.prisma.$transaction(async (tx) => {
                // Create facility
                const facility = await tx.facility.create({
                    data: {
                        type: data.type,
                        plan: data.plan,
                        scheduledTime: data.scheduledTime,
                        isActive: data.isActive,
                    },
                });
                // Create facility-branch relationships
                if (branchIds.length > 0) {
                    await tx.facilityBranch.createMany({
                        data: branchIds.map((branchId) => ({
                            facilityId: facility.id,
                            branchId,
                        })),
                    });
                }
                // Create translations
                if (translations && translations.length > 0) {
                    await tx.facilityTranslation.createMany({
                        data: translations.map((translation) => ({
                            facilityId: facility.id,
                            languageId: translation.languageId,
                            type: translation.type,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createFacility", error);
        }
    }
    async updateFacility(id, data) {
        try {
            await this.prisma.$transaction(async (tx) => {
                // Update facility
                const updateData = {};
                if (data.type !== undefined)
                    updateData.type = data.type;
                if (data.plan !== undefined)
                    updateData.plan = data.plan;
                if (data.scheduledTime !== undefined)
                    updateData.scheduledTime = data.scheduledTime;
                if (data.isActive !== undefined)
                    updateData.isActive = data.isActive;
                if (Object.keys(updateData).length > 0) {
                    await tx.facility.update({
                        where: { id },
                        data: updateData,
                    });
                }
                // Update branches if provided
                if (data.branchIds) {
                    // Delete existing relationships
                    await tx.facilityBranch.deleteMany({
                        where: { facilityId: id },
                    });
                    // Create new relationships
                    if (data.branchIds.length > 0) {
                        await tx.facilityBranch.createMany({
                            data: data.branchIds.map((branchId) => ({
                                facilityId: id,
                                branchId,
                            })),
                        });
                    }
                }
                // Update translations if provided
                if (data.translations && data.translations.length > 0) {
                    // First delete existing translations
                    await tx.facilityTranslation.deleteMany({
                        where: { facilityId: id },
                    });
                    // Then create new ones
                    await tx.facilityTranslation.createMany({
                        data: data.translations.map((translation) => ({
                            facilityId: id,
                            languageId: translation.languageId,
                            type: translation.type,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("updateFacility", error);
        }
    }
    // Override findById to include translations and branches
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    translations: true,
                    branches: true,
                } }, options);
            const facility = await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
            if (!facility)
                return null;
            return {
                id: facility.id,
                type: facility.type,
                plan: facility.plan,
                scheduledTime: facility.scheduledTime,
                isActive: facility.isActive,
                branchIds: facility.branches.map((relation) => relation.branchId),
                createdAt: facility.createdAt,
                updatedAt: facility.updatedAt,
                translations: facility.translations.map((translation) => ({
                    id: translation.id,
                    facilityId: translation.facilityId,
                    languageId: translation.languageId,
                    type: translation.type,
                })),
            };
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findAll(params) {
        try {
            const page = (params === null || params === void 0 ? void 0 : params.page) || 1;
            const limit = (params === null || params === void 0 ? void 0 : params.limit) || 10;
            const skip = (page - 1) * limit;
            const [facilities, totalCount] = await Promise.all([
                this.prisma.facility.findMany(Object.assign({ include: {
                        translations: true,
                        branches: true,
                    }, skip, take: limit, orderBy: { createdAt: "desc" } }, ((params === null || params === void 0 ? void 0 : params.filters) && { where: params.filters }))),
                this.prisma.facility.count((params === null || params === void 0 ? void 0 : params.filters) ? { where: params.filters } : undefined),
            ]);
            const items = facilities.map((facility) => ({
                id: facility.id,
                type: facility.type,
                plan: facility.plan,
                scheduledTime: facility.scheduledTime,
                isActive: facility.isActive,
                branchIds: facility.branches.map((relation) => relation.branchId),
                createdAt: facility.createdAt,
                updatedAt: facility.updatedAt,
                translations: facility.translations.map((translation) => ({
                    id: translation.id,
                    facilityId: translation.facilityId,
                    languageId: translation.languageId,
                    type: translation.type,
                })),
            }));
            return {
                items,
                total: totalCount,
                page,
                limit,
                totalPages: Math.ceil(totalCount / limit),
                hasNextPage: page < Math.ceil(totalCount / limit),
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("findAll", error);
        }
    }
    async getBranchesByFacilityIds(facilityIds) {
        try {
            const facilityBranches = await this.prisma.facilityBranch.findMany({
                where: {
                    facilityId: {
                        in: facilityIds,
                    },
                },
                include: {
                    branch: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            const branchesMap = new Map();
            facilityIds.forEach((facilityId) => {
                const branchesForFacility = facilityBranches
                    .filter((fb) => fb.facilityId === facilityId)
                    .map((fb) => ({
                    id: fb.branch.id,
                    name: fb.branch.name,
                }));
                branchesMap.set(facilityId, branchesForFacility);
            });
            return branchesMap;
        }
        catch (error) {
            this.handleError("getBranchesByFacilityIds", error);
        }
    }
};
exports.FacilityRepository = FacilityRepository;
exports.FacilityRepository = FacilityRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], FacilityRepository);
//# sourceMappingURL=facility.repository.js.map