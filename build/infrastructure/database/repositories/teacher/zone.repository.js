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
exports.ZoneRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let ZoneRepository = class ZoneRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("zone");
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
    // Override findAll to include translations and handle -1 limit for "get all"
    async findAll(params) {
        try {
            const { page = 1, limit = 10, orderBy, search, searchFields = ["name"], filters = {}, select, include = { translations: true }, } = params || {};
            // Special case: if limit is -1, get all records without pagination
            const paginationParams = limit === -1
                ? {}
                : {
                    skip: (Number(page) - 1) * Number(limit),
                    take: Number(limit),
                };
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
            // For "get all" queries, we don't need to count total
            if (limit === -1) {
                const items = await this.model.findMany(Object.assign({ where: whereClause, orderBy: orderByClause, select: selectClause, include: includeClause }, paginationParams));
                return {
                    items: items,
                    total: items.length,
                    page: 1,
                    limit: items.length,
                    totalPages: 1,
                    hasNextPage: false,
                    hasPreviousPage: false,
                };
            }
            // For normal paginated queries
            const [total, items] = await Promise.all([
                this.model.count({ where: whereClause }),
                this.model.findMany(Object.assign({ where: whereClause, orderBy: orderByClause, select: selectClause, include: includeClause }, paginationParams)),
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
exports.ZoneRepository = ZoneRepository;
exports.ZoneRepository = ZoneRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ZoneRepository);
//# sourceMappingURL=zone.repository.js.map