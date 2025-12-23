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
exports.ProgramRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let ProgramRepository = class ProgramRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("program");
    }
    async createWithSubjects(data) {
        try {
            const { subjects } = data, programData = __rest(data, ["subjects"]);
            await this.model.create({
                data: Object.assign(Object.assign({}, programData), { isActive: true, subjects: {
                        create: subjects,
                    } }),
            });
        }
        catch (error) {
            this.handleError("createWithSubjects", error);
        }
    }
    async updateWithSubjects(id, data) {
        try {
            const { subjects } = data, programData = __rest(data, ["subjects"]);
            if (subjects) {
                await this.model.update({
                    where: { id },
                    data: Object.assign(Object.assign({}, programData), { subjects: {
                            deleteMany: {},
                            create: subjects,
                        } }),
                });
            }
            else {
                await this.model.update({
                    where: { id },
                    data: programData,
                });
            }
        }
        catch (error) {
            this.handleError("updateWithSubjects", error);
        }
    }
    async findAllWithFilters(params) {
        try {
            const { page = 1, limit = 10, search, type, educationType, isActive = true, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            const where = { isActive };
            if (type)
                where.type = type;
            if (educationType)
                where.educationType = educationType;
            if (search)
                where.name = { contains: search };
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where,
                    skip,
                    take,
                    include: {
                        subjects: {
                            include: {
                                subject: true,
                            },
                        },
                        branch: true,
                        hall: true,
                    },
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
        }
    }
    async findByIdWithRelations(id) {
        try {
            return await this.model.findUnique({
                where: { id },
                include: {
                    subjects: {
                        include: {
                            subject: true,
                        },
                    },
                    branch: true,
                    hall: true,
                },
            });
        }
        catch (error) {
            this.handleError("findByIdWithRelations", error);
        }
    }
    async findProgramSubjectsWithFilters(params) {
        try {
            const { page = 1, limit = 10, programType, educationType, programClassification, grade, lang = "en", } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build the where condition for programs
            const where = { isActive: true };
            if (programType)
                where.type = programType;
            if (educationType)
                where.educationType = educationType;
            if (programClassification)
                where.programType = programClassification;
            // Handle grade filtering - ensure it's a number for the has operator
            if (grade !== undefined && !isNaN(Number(grade))) {
                const gradeNumber = Number(grade);
                where.grade = {
                    has: gradeNumber,
                };
            }
            // Get matching programs
            const matchingPrograms = await this.model.findMany({
                where,
                select: { id: true },
            });
            const programIds = matchingPrograms.map((prog) => prog.id);
            if (programIds.length === 0) {
                return [[], 0]; // Return empty results if no matching programs
            }
            // Get subjects with their programs
            const includeOptions = {
                program: {
                    select: {
                        id: true,
                        name: true,
                        type: true,
                        educationType: true,
                        programType: true,
                        grade: true,
                    },
                },
                subject: {
                    include: {},
                },
            };
            // Only include translations for non-English languages
            if (lang !== "en") {
                includeOptions.subject.include.SubjectTranslation = true;
            }
            const [items, total] = await Promise.all([
                this.prisma.programSubject.findMany({
                    where: {
                        programId: { in: programIds },
                    },
                    include: includeOptions,
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                this.prisma.programSubject.count({
                    where: {
                        programId: { in: programIds },
                    },
                }),
            ]);
            // Filter translations in memory after fetching
            if (lang !== "en") {
                items.forEach((item) => {
                    if (item.subject && item.subject.SubjectTranslation) {
                        item.subject.SubjectTranslation =
                            item.subject.SubjectTranslation.filter((t) => t.language === lang);
                    }
                });
            }
            return [items, total];
        }
        catch (error) {
            this.handleError("findProgramSubjectsWithFilters", error);
            return [[], 0]; // Ensure we return a value in case of error
        }
    }
};
exports.ProgramRepository = ProgramRepository;
exports.ProgramRepository = ProgramRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ProgramRepository);
//# sourceMappingURL=program.repository.js.map