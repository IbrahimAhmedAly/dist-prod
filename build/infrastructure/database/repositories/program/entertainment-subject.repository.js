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
exports.EntertainmentSubjectRepository = void 0;
// src/infrastructure/database/repositories/program/entertainment-subject.repository.ts
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let EntertainmentSubjectRepository = class EntertainmentSubjectRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("entertainmentSubject");
    }
    async createWithTranslations(data) {
        try {
            const { translations, ageGroupSettingIds } = data, subjectData = __rest(data, ["translations", "ageGroupSettingIds"]);
            await this.model.create({
                data: Object.assign(Object.assign({}, subjectData), { 
                    // Create relationships with age group settings
                    entertainmentSubjectAgeGroup: ageGroupSettingIds
                        ? {
                            create: ageGroupSettingIds.map((ageGroupSettingId) => ({
                                ageGroupSettingId,
                            })),
                        }
                        : undefined, 
                    // Create translations
                    EntertainmentSubjectTranslation: translations
                        ? {
                            create: translations.map((t) => ({
                                name: t.name,
                                languageId: t.languageId,
                            })),
                        }
                        : undefined }),
            });
        }
        catch (error) {
            this.handleError("createWithTranslations", error);
        }
    }
    async updateWithTranslations(id, data) {
        try {
            const { translations, ageGroups, ageGroupSettingIds } = data, subjectData = __rest(data, ["translations", "ageGroups", "ageGroupSettingIds"]);
            // First update the subject data
            await this.model.update({
                where: { id },
                data: Object.assign({}, subjectData),
            });
            // If ageGroupSettingIds are provided, update the relationships
            if (ageGroupSettingIds) {
                // Delete existing relationships
                await this.prisma.entertainmentSubjectAgeGroup.deleteMany({
                    where: { entertainmentSubjectId: id },
                });
                // Create new relationships
                if (ageGroupSettingIds.length > 0) {
                    await this.prisma.entertainmentSubjectAgeGroup.createMany({
                        data: ageGroupSettingIds.map((ageGroupSettingId) => ({
                            entertainmentSubjectId: id,
                            ageGroupSettingId,
                        })),
                    });
                }
            }
            // If translations are provided, update them
            if (translations && translations.length > 0) {
                // Handle each translation with upsert
                for (const translation of translations) {
                    await this.model.update({
                        where: { id },
                        data: {
                            EntertainmentSubjectTranslation: {
                                upsert: {
                                    where: {
                                        entertainmentSubjectId_languageId: {
                                            entertainmentSubjectId: id,
                                            languageId: translation.languageId,
                                        },
                                    },
                                    create: {
                                        name: translation.name,
                                        languageId: translation.languageId,
                                    },
                                    update: {
                                        name: translation.name,
                                    },
                                },
                            },
                        },
                    });
                }
            }
        }
        catch (error) {
            this.handleError("updateWithTranslations", error);
        }
    }
    async findOne(params) {
        try {
            // Sort the input array to ensure consistent comparison
            const sortedAgeGroupIds = [...params.ageGroupSettingIds].sort();
            // Find subjects with matching name and gender
            const subjects = await this.model.findMany({
                where: {
                    name: params.name,
                    gender: params.gender,
                },
                include: {
                    EntertainmentSubjectTranslation: true,
                    entertainmentSubjectAgeGroup: {
                        include: {
                            ageGroupSetting: true,
                        },
                    },
                },
            });
            // Find the subject with matching age group settings
            const matchingSubject = subjects.find((subject) => {
                var _a;
                const subjectAgeGroupIds = ((_a = subject.entertainmentSubjectAgeGroup) === null || _a === void 0 ? void 0 : _a.map((relation) => relation.ageGroupSettingId)) || [];
                // Sort for consistent comparison
                const sortedSubjectIds = [...subjectAgeGroupIds].sort();
                // If lengths don't match, arrays aren't equal
                if (sortedSubjectIds.length !== sortedAgeGroupIds.length) {
                    return false;
                }
                // Compare sorted arrays for equality
                return sortedSubjectIds.every((id, index) => id === sortedAgeGroupIds[index]);
            });
            if (!matchingSubject)
                return null;
            return this.transformPrismaResponse(matchingSubject);
        }
        catch (error) {
            this.handleError("findOne", error);
            return null;
        }
    }
    async findById(id) {
        try {
            const subject = await this.model.findUnique({
                where: { id },
                include: {
                    EntertainmentSubjectTranslation: true,
                    entertainmentSubjectAgeGroup: {
                        include: {
                            ageGroupSetting: true,
                        },
                    },
                },
            });
            if (!subject)
                return null;
            // Transform the result to match our entity interface
            return this.transformPrismaResponse(subject);
        }
        catch (error) {
            this.handleError("findById", error);
            return null;
        }
    }
    async findAllWithFilters(params) {
        try {
            const { page = 1, limit = 10, search, ageGroups, gender, isActive, languageId, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where condition
            const where = {};
            // Handle array of age group setting IDs
            if (ageGroups && ageGroups.length > 0) {
                where.entertainmentSubjectAgeGroup = {
                    some: {
                        ageGroupSettingId: {
                            in: ageGroups,
                        },
                    },
                };
            }
            if (gender)
                where.gender = gender;
            if (isActive !== undefined)
                where.isActive = isActive;
            // Handle search
            if (search) {
                where.OR = [{ name: { contains: search, mode: "insensitive" } }];
                // If languageId is provided, also search in translations
                if (languageId) {
                    where.OR.push({
                        EntertainmentSubjectTranslation: {
                            some: {
                                languageId,
                                name: { contains: search, mode: "insensitive" },
                            },
                        },
                    });
                }
            }
            // Execute the queries
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where,
                    include: {
                        EntertainmentSubjectTranslation: true,
                        entertainmentSubjectAgeGroup: {
                            include: {
                                ageGroupSetting: true,
                            },
                        },
                    },
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            // Transform the results
            const transformedItems = items.map((item) => this.transformPrismaResponse(item));
            return [transformedItems, total];
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
            return [[], 0];
        }
    }
    // Method for filtering by age group and gender with simplified response
    async findSimpleList(params) {
        try {
            const { page = 1, limit = 10, ageGroups, gender } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where condition
            const where = { isActive: true }; // Only return active subjects
            if (ageGroups && ageGroups.length > 0) {
                where.entertainmentSubjectAgeGroup = {
                    some: {
                        ageGroupSettingId: {
                            in: ageGroups,
                        },
                    },
                };
            }
            if (gender)
                where.gender = gender;
            // Execute the queries with only the needed fields
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where,
                    select: {
                        id: true,
                        name: true,
                    },
                    skip,
                    take,
                    orderBy: { name: "asc" }, // Order alphabetically
                }),
                this.model.count({ where }),
            ]);
            // Items are already in the simple format
            return [items, total];
        }
        catch (error) {
            this.handleError("findSimpleList", error);
            return [[], 0];
        }
    }
    // Helper method to transform Prisma response to our entity format
    transformPrismaResponse(data) {
        var _a;
        const transformedSubject = {
            id: data.id,
            name: data.name,
            ageGroups: ((_a = data.entertainmentSubjectAgeGroup) === null || _a === void 0 ? void 0 : _a.map((relation) => ({
                id: relation.ageGroupSetting.id,
                fromAge: relation.ageGroupSetting.fromAge,
                toAge: relation.ageGroupSetting.toAge,
            }))) || [],
            gender: data.gender,
            isActive: data.isActive,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        // Add translations if available
        if (data.EntertainmentSubjectTranslation &&
            data.EntertainmentSubjectTranslation.length > 0) {
            transformedSubject.translations =
                data.EntertainmentSubjectTranslation.map((t) => ({
                    id: t.id,
                    entertainmentSubjectId: t.entertainmentSubjectId,
                    languageId: t.languageId,
                    name: t.name,
                }));
        }
        return transformedSubject;
    }
};
exports.EntertainmentSubjectRepository = EntertainmentSubjectRepository;
exports.EntertainmentSubjectRepository = EntertainmentSubjectRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], EntertainmentSubjectRepository);
//# sourceMappingURL=entertainment-subject.repository.js.map