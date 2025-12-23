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
exports.SupervisorTypeRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("@/infrastructure/database/repositories/BaseRepository");
let SupervisorTypeRepository = class SupervisorTypeRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("supervisorType");
    }
    async createSupervisorType(data) {
        try {
            const { translations = [] } = data, typeData = __rest(data, ["translations"]);
            const result = await this.model.create({
                data: {
                    name: typeData.name,
                    isActive: true,
                    translations: {
                        create: translations.map((translation) => ({
                            languageId: translation.languageId,
                            name: translation.name,
                        })),
                    },
                },
            });
            return result.id;
        }
        catch (error) {
            this.handleError("createSupervisorType", error);
        }
    }
    async updateSupervisorType(id, data) {
        try {
            const { translations } = data, updateData = __rest(data, ["translations"]);
            // First update the main entity
            await this.model.update({
                where: { id },
                data: updateData,
            });
            // If translations are provided, handle them
            if (translations && translations.length > 0) {
                for (const translation of translations) {
                    await this.prisma.supervisorTypeTranslation.upsert({
                        where: {
                            supervisorTypeId_languageId: {
                                supervisorTypeId: id,
                                languageId: translation.languageId,
                            },
                        },
                        update: {
                            name: translation.name,
                        },
                        create: {
                            supervisorTypeId: id,
                            languageId: translation.languageId,
                            name: translation.name,
                        },
                    });
                }
            }
        }
        catch (error) {
            this.handleError("updateSupervisorType", error);
        }
    }
    async findById(id, lang) {
        try {
            const includeClause = {
                translations: {
                    include: {
                        language: true,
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
            const { page = 1, limit = 10, search, searchFields = ["name"], filters = {}, orderBy, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where clause
            let whereClause = Object.assign({}, filters);
            if (search && searchFields.length > 0) {
                const searchConditions = searchFields.map((field) => ({
                    [field]: {
                        contains: search,
                        mode: "insensitive",
                    },
                }));
                // Also search in translations
                searchConditions.push({
                    translations: {
                        some: {
                            name: {
                                contains: search,
                                mode: "insensitive",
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
                        translations: {
                            include: {
                                language: true,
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
};
exports.SupervisorTypeRepository = SupervisorTypeRepository;
exports.SupervisorTypeRepository = SupervisorTypeRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], SupervisorTypeRepository);
//# sourceMappingURL=supervisor-type.repository.js.map