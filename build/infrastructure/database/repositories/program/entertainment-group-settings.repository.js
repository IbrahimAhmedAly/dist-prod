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
exports.EntertainmentGroupSettingsRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("@/infrastructure/database/repositories/BaseRepository");
let EntertainmentGroupSettingsRepository = class EntertainmentGroupSettingsRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("entertainmentGroupSettings");
    }
    async createEntertainmentGroupSettings(data) {
        try {
            const settings = await this.model.create({
                data: {
                    hallId: data.hallId,
                    groupCapacity: data.groupCapacity,
                    firstSubGroup: data.firstSubGroup,
                    secondSubGroup: data.secondSubGroup,
                    supervisorSpan: data.supervisorSpan,
                    isActive: true,
                },
            });
            return settings.id;
        }
        catch (error) {
            this.handleError("createEntertainmentGroupSettings", error);
        }
    }
    async updateEntertainmentGroupSettings(id, data) {
        try {
            await this.model.update({
                where: { id },
                data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (data.hallId && { hallId: data.hallId })), (data.groupCapacity !== undefined && {
                    groupCapacity: data.groupCapacity,
                })), (data.firstSubGroup !== undefined && {
                    firstSubGroup: data.firstSubGroup,
                })), (data.secondSubGroup !== undefined && {
                    secondSubGroup: data.secondSubGroup,
                })), (data.supervisorSpan !== undefined && {
                    supervisorSpan: data.supervisorSpan,
                })), (data.isActive !== undefined && { isActive: data.isActive })),
            });
        }
        catch (error) {
            this.handleError("updateEntertainmentGroupSettings", error);
        }
    }
    async findById(id) {
        try {
            const settings = await this.model.findUnique({
                where: { id },
                include: {
                    hall: true,
                },
            });
            return settings;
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
            if (search && searchFields.length > 0) {
                // Handle search in related entities
                const searchConditions = [];
                searchFields.forEach((field) => {
                    if (field.includes(".")) {
                        const [relation, subField] = field.split(".");
                        if (relation === "hall") {
                            searchConditions.push({
                                hall: {
                                    [subField]: {
                                        contains: search,
                                        mode: "insensitive",
                                    },
                                },
                            });
                        }
                    }
                    else {
                        searchConditions.push({
                            [field]: {
                                contains: search,
                                mode: "insensitive",
                            },
                        });
                    }
                });
                if (searchConditions.length > 0) {
                    whereClause.OR = searchConditions;
                }
            }
            // Get total count and items
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderBy || { createdAt: "desc" },
                    include: {
                        hall: true,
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
    async findByHallId(hallId) {
        try {
            const settings = await this.model.findFirst({
                where: {
                    hallId,
                    isActive: true,
                },
                include: {
                    hall: true,
                },
            });
            return settings;
        }
        catch (error) {
            this.handleError("findByHallId", error);
            return null;
        }
    }
};
exports.EntertainmentGroupSettingsRepository = EntertainmentGroupSettingsRepository;
exports.EntertainmentGroupSettingsRepository = EntertainmentGroupSettingsRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], EntertainmentGroupSettingsRepository);
//# sourceMappingURL=entertainment-group-settings.repository.js.map