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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoneGroupRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let ZoneGroupRepository = class ZoneGroupRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("zoneGroup");
    }
    async createZoneGroup(data) {
        try {
            const { translations } = data, zoneGroupData = __rest(data, ["translations"]);
            await this.prisma.$transaction(async (tx) => {
                var _a;
                // Create the zone group without relations
                const zoneGroup = await tx.zoneGroup.create({
                    data: Object.assign(Object.assign({}, zoneGroupData), { isActive: (_a = zoneGroupData.isActive) !== null && _a !== void 0 ? _a : true }),
                });
                // Add translations if provided
                if (translations && translations.length > 0) {
                    await tx.zoneGroupTranslation.createMany({
                        data: translations.map((translation) => ({
                            zoneGroupId: zoneGroup.id,
                            languageId: translation.languageId,
                            name: translation.name,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createZoneGroup", error);
        }
    }
    async updateZoneGroup(id, data) {
        try {
            const { translations } = data, zoneGroupData = __rest(data, ["translations"]);
            await this.prisma.$transaction(async (tx) => {
                // Update the zone group without relations
                await tx.zoneGroup.update({
                    where: { id },
                    data: zoneGroupData,
                });
                // Handle translations if provided
                if (translations && translations.length > 0) {
                    // Delete existing translations
                    await tx.zoneGroupTranslation.deleteMany({
                        where: { zoneGroupId: id },
                    });
                    // Add new translations
                    await tx.zoneGroupTranslation.createMany({
                        data: translations.map((translation) => ({
                            zoneGroupId: id,
                            languageId: translation.languageId,
                            name: translation.name,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("updateZoneGroup", error);
        }
    }
    // Override findById to include translations
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    translations: true,
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    // Override findAll to include translations
    async findAll(params) {
        try {
            const { page = 1, limit = 10, orderBy, search, searchFields = ["name"], filters = {}, select, include = { translations: true }, } = params || {};
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            let whereClause = Object.assign({}, filters);
            // Add search functionality
            if (search && searchFields.length > 0) {
                whereClause.OR = [
                    // Search in main name field
                    ...searchFields.map((field) => ({
                        [field]: { contains: search, mode: "insensitive" },
                    })),
                    // Search in translations
                    {
                        translations: {
                            some: {
                                name: { contains: search, mode: "insensitive" },
                            },
                        },
                    },
                ];
            }
            const orderByClause = this.prepareOrderByClause(orderBy);
            const selectClause = this.prepareSelectClause(select);
            const includeClause = include || {};
            const [total, items] = await Promise.all([
                this.model.count({ where: whereClause }),
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderByClause,
                    select: selectClause,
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
};
exports.ZoneGroupRepository = ZoneGroupRepository;
exports.ZoneGroupRepository = ZoneGroupRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ZoneGroupRepository);
//# sourceMappingURL=zone-group.repository.js.map