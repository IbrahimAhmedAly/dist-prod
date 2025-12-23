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
exports.EntertainmentCategoryRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let EntertainmentCategoryRepository = class EntertainmentCategoryRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("entertainmentCategory");
    }
    async createWithTranslationsAndEntertainmentSubjects(data) {
        try {
            const { translations, entertainmentSubjectIds } = data, categoryData = __rest(data, ["translations", "entertainmentSubjectIds"]);
            // Create category with translations
            const result = await this.model.create({
                data: Object.assign(Object.assign({}, categoryData), { translations: translations
                        ? {
                            create: translations.map((t) => ({
                                name: t.name,
                                languageId: t.languageId,
                            })),
                        }
                        : undefined, 
                    // Create entertainment subject associations
                    subjects: {
                        create: entertainmentSubjectIds.map((subjectId) => ({
                            entertainmentSubject: { connect: { id: subjectId } },
                        })),
                    } }),
            });
            return result.id;
        }
        catch (error) {
            this.handleError("createWithTranslationsAndEntertainmentSubjects", error);
        }
    }
    async updateWithTranslationsAndEntertainmentSubjects(id, data) {
        try {
            const { translations, entertainmentSubjectIds } = data, categoryData = __rest(data, ["translations", "entertainmentSubjectIds"]);
            // Update basic category data
            await this.model.update({
                where: { id },
                data: categoryData,
            });
            // Update translations if provided
            if (translations && translations.length > 0) {
                for (const translation of translations) {
                    await this.model.update({
                        where: { id },
                        data: {
                            translations: {
                                upsert: {
                                    where: {
                                        categoryId_languageId: {
                                            categoryId: id,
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
            // Update entertainment subject associations if provided
            if (entertainmentSubjectIds && entertainmentSubjectIds.length > 0) {
                // First delete all existing associations
                await this.prisma.categoryToEntertainmentSubject.deleteMany({
                    where: { categoryId: id },
                });
                // Then create new associations
                await this.model.update({
                    where: { id },
                    data: {
                        subjects: {
                            create: entertainmentSubjectIds.map((subjectId) => ({
                                entertainmentSubject: { connect: { id: subjectId } },
                            })),
                        },
                    },
                });
            }
        }
        catch (error) {
            this.handleError("updateWithTranslationsAndEntertainmentSubjects", error);
        }
    }
    async findById(id) {
        try {
            const category = await this.model.findUnique({
                where: { id },
                include: {
                    translations: true,
                    subjects: {
                        include: {
                            entertainmentSubject: {
                                select: {
                                    id: true,
                                    name: true,
                                    // ageGroups: true,
                                },
                            },
                        },
                    },
                },
            });
            if (!category)
                return null;
            // Transform the result to match our entity interface
            const transformedCategory = Object.assign(Object.assign({}, category), { entertainmentSubjects: category.subjects.map((cs) => cs.entertainmentSubject) });
            return transformedCategory;
        }
        catch (error) {
            this.handleError("findById", error);
            return null;
        }
    }
    async findAllWithFilters(params) {
        try {
            const { page = 1, limit = 10, search, isActive, languageId } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where condition
            let where = {};
            if (isActive !== undefined)
                where.isActive = isActive;
            // Handle search
            if (search) {
                where.OR = [{ name: { contains: search, mode: "insensitive" } }];
                // If languageId is provided, also search in translations
                if (languageId) {
                    where.OR.push({
                        translations: {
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
                        translations: true,
                        subjects: {
                            include: {
                                entertainmentSubject: {
                                    select: {
                                        id: true,
                                        name: true,
                                        // ageGroups: true,
                                    },
                                },
                            },
                        },
                    },
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            // Transform the results to match our entity interface
            const transformedItems = items.map((item) => (Object.assign(Object.assign({}, item), { entertainmentSubjects: item.subjects.map((cs) => cs.entertainmentSubject) })));
            return [transformedItems, total];
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
            return [[], 0];
        }
    }
};
exports.EntertainmentCategoryRepository = EntertainmentCategoryRepository;
exports.EntertainmentCategoryRepository = EntertainmentCategoryRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], EntertainmentCategoryRepository);
//# sourceMappingURL=entertainment-category.repository.js.map