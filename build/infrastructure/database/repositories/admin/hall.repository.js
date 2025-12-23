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
exports.HallRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const hall_mapper_1 = require("@/domain/mappers/hall.mapper");
const prisma_mapping_1 = require("@/utils/types/prisma-mapping");
const gender_enum_1 = require("@/domain/enums/gender.enum");
let HallRepository = class HallRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("hall");
    }
    async createHallWithClasses(data) {
        try {
            const { hallClasses } = data, hallData = __rest(data, ["hallClasses"]);
            // Create hall with classes, adding gender to hall classes if the hall has TIME_SLOT gender
            await this.model.create({
                data: Object.assign(Object.assign({}, hallData), { days: { set: hallData.days }, hallClasses: {
                        create: hallClasses.map((hallClass) => (Object.assign(Object.assign({}, hallClass), (hallData.gender === gender_enum_1.Gender.TIME_SLOT && {
                            gender: hallClass.gender,
                        })))),
                    } }),
            });
        }
        catch (error) {
            this.handleError("createHallWithClasses", error);
        }
    }
    async updateHallWithClasses(id, data) {
        try {
            const { hallClasses } = data, hallData = __rest(data, ["hallClasses"]);
            if (hallClasses) {
                await this.model.update({
                    where: { id },
                    data: Object.assign(Object.assign(Object.assign({}, hallData), (hallData.days && { days: { set: hallData.days } })), { hallClasses: {
                            deleteMany: {},
                            create: hallClasses.map((hallClass) => (Object.assign(Object.assign({}, hallClass), // Check if gender is provided in the update, otherwise fetch current hall to check
                            (hallData.gender === gender_enum_1.Gender.TIME_SLOT && {
                                gender: hallClass.gender,
                            })))),
                        } }),
                });
            }
            else {
                await this.model.update({
                    where: { id },
                    data: Object.assign(Object.assign({}, hallData), (hallData.days && { days: { set: hallData.days } })),
                });
            }
        }
        catch (error) {
            this.handleError("updateHallWithClasses", error);
        }
    }
    async getHallsWithRelations(page, limit) {
        try {
            const skip = (page - 1) * limit;
            const [total, prismaHalls] = await Promise.all([
                this.prisma.hall.count(),
                this.prisma.hall.findMany({
                    skip,
                    take: limit,
                    include: {
                        branch: true,
                    },
                    orderBy: { createdAt: "desc" },
                }),
            ]);
            const mappedHalls = prismaHalls.map((hall) => (0, prisma_mapping_1.mapPrismaToHallBasic)(hall));
            const dtoItems = mappedHalls.map((hall) => hall_mapper_1.HallMapper.toDto(hall));
            return {
                items: dtoItems,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasNextPage: skip + limit < total,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("getHallsWithRelations", error);
        }
    }
    async getHallWithDetails(id) {
        try {
            const hall = await this.prisma.hall.findUnique({
                where: { id },
                include: {
                    hallClasses: true,
                    branch: true,
                },
            });
            if (!hall)
                return null;
            const mappedHall = (0, prisma_mapping_1.mapPrismaToHallWithRelations)(hall);
            return hall_mapper_1.HallMapper.toDetailDto(mappedHall);
        }
        catch (error) {
            this.handleError("getHallWithDetails", error);
        }
    }
    async getHallsByProgramType(programType, page, limit, filters) {
        try {
            const skip = (page - 1) * limit;
            // Build the where clause with filters
            const where = {
                programType,
                isActive: true,
            };
            // Apply optional filters if provided
            if (filters === null || filters === void 0 ? void 0 : filters.branchId) {
                where.branchId = filters.branchId;
            }
            // Modified gender filter to include TIME_SLOT halls
            if (filters === null || filters === void 0 ? void 0 : filters.gender) {
                where.OR = [{ gender: filters.gender }, { gender: "TIME_SLOT" }];
            }
            const [total, halls] = await Promise.all([
                this.prisma.hall.count({ where }),
                this.prisma.hall.findMany({
                    where,
                    select: {
                        id: true,
                        name: true,
                        programType: true,
                        hallType: true,
                    },
                    skip,
                    take: limit,
                    orderBy: { name: "asc" },
                }),
            ]);
            // Map directly to the select DTO
            const dtoItems = hall_mapper_1.HallMapper.toSelectDtoList(halls);
            return {
                items: dtoItems,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasNextPage: skip + limit < total,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("getHallsByProgramType", error);
        }
    }
};
exports.HallRepository = HallRepository;
exports.HallRepository = HallRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], HallRepository);
//# sourceMappingURL=hall.repository.js.map