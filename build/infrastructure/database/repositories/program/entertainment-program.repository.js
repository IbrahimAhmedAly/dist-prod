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
exports.EntertainmentProgramRepository = void 0;
// src/infrastructure/database/repositories/program/entertainment-program.repository.ts
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let EntertainmentProgramRepository = class EntertainmentProgramRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("entertainmentProgram");
    }
    async createWithDetails(data) {
        try {
            const { translations, subjectAssignments, programGroups, dayPrice, weekPrice, monthPrice } = data, programData = __rest(data, ["translations", "subjectAssignments", "programGroups", "dayPrice", "weekPrice", "monthPrice"]);
            // Parse decimal values if they're strings
            const parsedDayPrice = dayPrice
                ? typeof dayPrice === "string"
                    ? parseFloat(dayPrice)
                    : dayPrice
                : undefined;
            const parsedWeekPrice = weekPrice
                ? typeof weekPrice === "string"
                    ? parseFloat(weekPrice)
                    : weekPrice
                : undefined;
            const parsedMonthPrice = monthPrice
                ? typeof monthPrice === "string"
                    ? parseFloat(monthPrice)
                    : monthPrice
                : undefined;
            // Create program with translations, groups, and subject assignments
            const result = await this.model.create({
                data: Object.assign(Object.assign({}, programData), { dayPrice: parsedDayPrice, weekPrice: parsedWeekPrice, monthPrice: parsedMonthPrice, 
                    // Add translations
                    translations: translations
                        ? {
                            create: translations.map((t) => ({
                                name: t.name,
                                languageId: t.languageId,
                            })),
                        }
                        : undefined, 
                    // Add program groups
                    programGroups: {
                        create: programGroups.map((group) => ({
                            name: group.name,
                            days: group.days,
                        })),
                    }, 
                    // Add subject assignments
                    programSubjects: {
                        create: subjectAssignments.map((assignment) => ({
                            entertainmentSubject: {
                                connect: { id: assignment.entertainmentSubjectId },
                            },
                            day: assignment.day,
                            hallClass: {
                                connect: { id: assignment.hallClassId },
                            },
                        })),
                    } }),
            });
            return result.id;
        }
        catch (error) {
            this.handleError("createWithDetails", error);
        }
    }
    async updateWithDetails(id, data) {
        try {
            const { translations, subjectAssignments, programGroups, dayPrice, weekPrice, monthPrice, enableBreak, breakAfterClass, breakMinutes } = data, programData = __rest(data, ["translations", "subjectAssignments", "programGroups", "dayPrice", "weekPrice", "monthPrice", "enableBreak", "breakAfterClass", "breakMinutes"]);
            // Parse decimal values if they're strings
            const parsedDayPrice = dayPrice !== undefined
                ? typeof dayPrice === "string"
                    ? parseFloat(dayPrice)
                    : dayPrice
                : undefined;
            const parsedWeekPrice = weekPrice !== undefined
                ? typeof weekPrice === "string"
                    ? parseFloat(weekPrice)
                    : weekPrice
                : undefined;
            const parsedMonthPrice = monthPrice !== undefined
                ? typeof monthPrice === "string"
                    ? parseFloat(monthPrice)
                    : monthPrice
                : undefined;
            // Update basic program data
            await this.model.update({
                where: { id },
                data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, programData), { dayPrice: parsedDayPrice, weekPrice: parsedWeekPrice, monthPrice: parsedMonthPrice }), (enableBreak !== undefined && { enableBreak })), (breakAfterClass !== undefined && { breakAfterClass })), (breakMinutes !== undefined && { breakMinutes })),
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
                                        programId_languageId: {
                                            programId: id,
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
            // Update program groups if provided
            if (programGroups && programGroups.length > 0) {
                // First delete all existing groups
                await this.prisma.programGroup.deleteMany({
                    where: { programId: id },
                });
                // Then create new groups
                await this.model.update({
                    where: { id },
                    data: {
                        programGroups: {
                            create: programGroups.map((group) => ({
                                name: group.name,
                                days: group.days,
                            })),
                        },
                    },
                });
            }
            // Update subject assignments if provided
            if (subjectAssignments && subjectAssignments.length > 0) {
                // First delete all existing assignments
                await this.prisma.programSubjectAssignment.deleteMany({
                    where: { programId: id },
                });
                // Then create new assignments
                await this.model.update({
                    where: { id },
                    data: {
                        programSubjects: {
                            create: subjectAssignments.map((assignment) => ({
                                entertainmentSubject: {
                                    connect: { id: assignment.entertainmentSubjectId },
                                },
                                day: assignment.day,
                                hallClass: {
                                    connect: { id: assignment.hallClassId },
                                },
                            })),
                        },
                    },
                });
            }
        }
        catch (error) {
            this.handleError("updateWithDetails", error);
        }
    }
    async findById(id) {
        try {
            const program = await this.model.findUnique({
                where: { id },
                include: {
                    translations: true,
                    ProgramGroup: true,
                    branch: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                    hall: {
                        select: {
                            id: true,
                            name: true,
                            hallNo: true,
                            hallClasses: true,
                        },
                    },
                    ageGroupSetting: true,
                    ProgramSubjectAssignment: {
                        include: {
                            entertainmentSubject: {
                                select: {
                                    id: true,
                                    name: true,
                                    // ageGroupsArray: true, // Changed from ageGroups to ageGroupsArray
                                },
                            },
                            hallClass: true,
                        },
                    },
                },
            });
            if (!program)
                return null;
            // Map the Prisma model field names to your entity interface field names
            const mappedProgram = Object.assign(Object.assign({}, program), { programGroups: program.ProgramGroup, programSubjects: program.ProgramSubjectAssignment.map((assignment) => (Object.assign(Object.assign({}, assignment), { entertainmentSubject: assignment.entertainmentSubject
                        ? Object.assign(Object.assign({}, assignment.entertainmentSubject), { ageGroups: assignment.entertainmentSubject.ageGroupsArray }) : undefined }))) });
            return mappedProgram;
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findAllWithFilters(params) {
        try {
            const { page = 1, limit = 10, search, ageGroup, branchId, isActive, languageId, startDate, endDate, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where condition
            let where = {};
            if (ageGroup)
                where.ageGroup = ageGroup;
            if (branchId)
                where.branchId = branchId;
            if (isActive !== undefined)
                where.isActive = isActive;
            // Filter by date range if provided
            if (startDate && endDate) {
                where.OR = [
                    {
                        // Programs that start within the range
                        startDate: {
                            gte: startDate,
                            lte: endDate,
                        },
                    },
                    {
                        // Programs that end within our range
                        endDate: {
                            gte: startDate,
                            lte: endDate,
                        },
                    },
                    {
                        // Programs that completely span our range
                        AND: [
                            { startDate: { lte: startDate } },
                            { endDate: { gte: endDate } },
                        ],
                    },
                ];
            }
            else if (startDate) {
                where.startDate = { gte: startDate };
            }
            else if (endDate) {
                where.endDate = { lte: endDate };
            }
            // Handle search
            if (search) {
                where.OR = where.OR || [];
                where.OR.push({ name: { contains: search, mode: "insensitive" } });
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
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
            return [[], 0];
        }
    }
    // Check if hall is available during specified period
    async isHallAvailable(hallId, startDate, endDate, excludeProgramId) {
        try {
            // Query for any overlapping programs using this hall
            const overlappingPrograms = await this.model.findMany({
                where: {
                    hallId,
                    id: excludeProgramId ? { not: excludeProgramId } : undefined,
                    OR: [
                        {
                            // Programs that start within our range
                            startDate: {
                                gte: startDate,
                                lte: endDate,
                            },
                        },
                        {
                            // Programs that end within our range
                            endDate: {
                                gte: startDate,
                                lte: endDate,
                            },
                        },
                        {
                            // Programs that completely span our range
                            AND: [
                                { startDate: { lte: startDate } },
                                { endDate: { gte: endDate } },
                            ],
                        },
                    ],
                },
            });
            // If no overlapping programs found, hall is available
            return overlappingPrograms.length === 0;
        }
        catch (error) {
            this.handleError("isHallAvailable", error);
            return false;
        }
    }
};
exports.EntertainmentProgramRepository = EntertainmentProgramRepository;
exports.EntertainmentProgramRepository = EntertainmentProgramRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], EntertainmentProgramRepository);
//# sourceMappingURL=entertainment-program.repository.js.map