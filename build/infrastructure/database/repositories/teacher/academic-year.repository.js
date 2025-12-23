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
exports.AcademicYearRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let AcademicYearRepository = class AcademicYearRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("academicYear");
    }
    async createAcademicYear(data) {
        try {
            const { semesters } = data, academicYearData = __rest(data, ["semesters"]);
            await this.prisma.$transaction(async (tx) => {
                var _a;
                // Create the academic year
                const academicYear = await tx.academicYear.create({
                    data: Object.assign(Object.assign({}, academicYearData), { isActive: (_a = academicYearData.isActive) !== null && _a !== void 0 ? _a : true, isStarted: false, isFinished: false, startedAt: null, finishedAt: null }),
                });
                // Add semesters
                if (semesters && semesters.length > 0) {
                    await tx.academicYearSemester.createMany({
                        data: semesters.map((semester) => (Object.assign({ academicYearId: academicYear.id }, semester))),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createAcademicYear", error);
        }
    }
    async updateAcademicYear(id, data) {
        try {
            const { semesters } = data, academicYearData = __rest(data, ["semesters"]);
            // Check if the academic year is already started or finished
            const existingAcademicYear = await this.findById(id);
            if (!existingAcademicYear) {
                throw new ApplicationError_1.ApplicationError("Academic year not found", 404);
            }
            if (existingAcademicYear.isStarted) {
                throw new ApplicationError_1.ApplicationError("Cannot update an academic year that has already started", 400);
            }
            await this.prisma.$transaction(async (tx) => {
                // Update the academic year
                await tx.academicYear.update({
                    where: { id },
                    data: academicYearData,
                });
                // Handle semesters if provided
                if (semesters && semesters.length > 0) {
                    // First, delete all existing semesters
                    await tx.academicYearSemester.deleteMany({
                        where: { academicYearId: id },
                    });
                    // Then, create new semesters
                    // Ensure all required fields are present with defaults from existing data if needed
                    await tx.academicYearSemester.createMany({
                        data: semesters.map((semester) => {
                            var _a, _b, _c, _d, _e, _f, _g, _h, _j;
                            // Make sure all required fields have values
                            const semesterData = {
                                academicYearId: id,
                                semesterNumber: (_a = semester.semesterNumber) !== null && _a !== void 0 ? _a : 1, // Default to 1 if undefined
                                nameEn: (_b = semester.nameEn) !== null && _b !== void 0 ? _b : "",
                                nameAr: (_c = semester.nameAr) !== null && _c !== void 0 ? _c : "",
                                startDate: (_d = semester.startDate) !== null && _d !== void 0 ? _d : new Date(),
                                endDate: (_e = semester.endDate) !== null && _e !== void 0 ? _e : new Date(),
                                examNightsStartDate: (_f = semester.examNightsStartDate) !== null && _f !== void 0 ? _f : new Date(),
                                examNightsEndDate: (_g = semester.examNightsEndDate) !== null && _g !== void 0 ? _g : new Date(),
                                finalRevisionStartDate: (_h = semester.finalRevisionStartDate) !== null && _h !== void 0 ? _h : new Date(),
                                finalRevisionEndDate: (_j = semester.finalRevisionEndDate) !== null && _j !== void 0 ? _j : new Date(),
                            };
                            return semesterData;
                        }),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("updateAcademicYear", error);
        }
    }
    async startAcademicYear(id) {
        try {
            const academicYear = await this.findById(id);
            if (!academicYear) {
                throw new ApplicationError_1.ApplicationError("Academic year not found", 404);
            }
            if (academicYear.isStarted) {
                throw new ApplicationError_1.ApplicationError("Academic year has already been started", 400);
            }
            if (academicYear.isFinished) {
                throw new ApplicationError_1.ApplicationError("Cannot start a finished academic year", 400);
            }
            await this.prisma.academicYear.update({
                where: { id },
                data: {
                    isStarted: true,
                    startedAt: new Date(),
                },
            });
        }
        catch (error) {
            this.handleError("startAcademicYear", error);
        }
    }
    async finishAcademicYear(id) {
        try {
            const academicYear = await this.findById(id);
            if (!academicYear) {
                throw new ApplicationError_1.ApplicationError("Academic year not found", 404);
            }
            if (!academicYear.isStarted) {
                throw new ApplicationError_1.ApplicationError("Academic year has not been started yet", 400);
            }
            if (academicYear.isFinished) {
                throw new ApplicationError_1.ApplicationError("Academic year has already been finished", 400);
            }
            await this.prisma.academicYear.update({
                where: { id },
                data: {
                    isFinished: true,
                    finishedAt: new Date(),
                },
            });
        }
        catch (error) {
            this.handleError("finishAcademicYear", error);
        }
    }
    // Override findById to include semesters
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    semesters: {
                        orderBy: {
                            semesterNumber: "asc",
                        },
                    },
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    // Override findAll to include semesters
    async findAll(params) {
        try {
            const { page = 1, limit = 10, orderBy, search, searchFields = ["year"], filters = {}, select, include = {
                semesters: {
                    orderBy: {
                        semesterNumber: "asc",
                    },
                },
            }, } = params || {};
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            let whereClause = Object.assign({}, filters);
            // Add search functionality
            if (search && searchFields.length > 0) {
                whereClause.OR = searchFields.map((field) => ({
                    [field]: { contains: search, mode: "insensitive" },
                }));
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
exports.AcademicYearRepository = AcademicYearRepository;
exports.AcademicYearRepository = AcademicYearRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], AcademicYearRepository);
//# sourceMappingURL=academic-year.repository.js.map