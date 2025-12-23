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
exports.SubjectRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let SubjectRepository = class SubjectRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("subject");
    }
    async createWithTranslations(data) {
        try {
            const { translations } = data, subjectData = __rest(data, ["translations"]);
            await this.model.create({
                data: Object.assign(Object.assign({}, subjectData), { SubjectTranslation: translations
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
            const { translations } = data, subjectData = __rest(data, ["translations"]);
            // If translations are provided, update them
            if (translations && translations.length > 0) {
                // First update the subject data
                await this.model.update({
                    where: { id },
                    data: Object.assign({}, subjectData),
                });
                // Then handle each translation with upsert
                for (const translation of translations) {
                    await this.model.update({
                        where: { id },
                        data: {
                            SubjectTranslation: {
                                upsert: {
                                    where: {
                                        subjectId_languageId: {
                                            subjectId: id,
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
            else {
                // If no translations, just update the subject
                await this.model.update({
                    where: { id },
                    data: subjectData,
                });
            }
        }
        catch (error) {
            this.handleError("updateWithTranslations", error);
        }
    }
    async findById(id) {
        try {
            const subject = await this.model.findUnique({
                where: { id },
                include: {
                    SubjectTranslation: true,
                },
            });
            if (!subject)
                return null;
            // Transform the result to match our entity interface
            const transformedSubject = Object.assign(Object.assign({}, subject), { translations: subject.SubjectTranslation.map((t) => ({
                    id: t.id,
                    name: t.name,
                    languageId: t.languageId,
                    subjectId: t.subjectId,
                })) });
            return transformedSubject;
        }
        catch (error) {
            this.handleError("findById", error);
            return null;
        }
    }
    async findAllWithFilters(params) {
        try {
            const { page = 1, limit = 10, search, educationType, languageId, isActive, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where condition
            const where = {};
            if (educationType)
                where.educationType = educationType;
            if (isActive !== undefined)
                where.isActive = isActive;
            // Handle search
            if (search) {
                where.OR = [{ name: { contains: search, mode: "insensitive" } }];
                // If languageId is provided, also search in translations
                if (languageId) {
                    where.OR.push({
                        SubjectTranslation: {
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
                        SubjectTranslation: true,
                    },
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            // Transform the results to match our entity interface
            // Add explicit typing to the item parameter
            const transformedItems = items.map((item) => (Object.assign(Object.assign({}, item), { translations: item.SubjectTranslation.map((t) => ({
                    id: t.id,
                    name: t.name,
                    languageId: t.languageId,
                    subjectId: t.subjectId,
                })) })));
            return [transformedItems, total];
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
            return [[], 0];
        }
    }
};
exports.SubjectRepository = SubjectRepository;
exports.SubjectRepository = SubjectRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], SubjectRepository);
//# sourceMappingURL=subject.repository.js.map