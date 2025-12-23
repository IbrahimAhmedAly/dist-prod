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
exports.TeacherRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let TeacherRepository = class TeacherRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("teacher");
    }
    async createTeacher(data) {
        try {
            const { zoneToZoneGroupIds, // These are now zoneAssignmentGroupIds but we keep the param name
            teachingCertifications, subjectGrades, availability, grades } = data, teacherData = __rest(data, ["zoneToZoneGroupIds", "teachingCertifications", "subjectGrades", "availability", "grades"]);
            await this.prisma.$transaction(async (tx) => {
                var _a;
                // Create teacher record
                const teacher = await tx.teacher.create({
                    data: {
                        teacherId: teacherData.teacherId,
                        email: teacherData.email,
                        password: teacherData.password,
                        name: teacherData.name,
                        nameAr: teacherData.nameAr,
                        civilId: teacherData.civilId,
                        nationality: teacherData.nationality,
                        gender: teacherData.gender,
                        ownsCar: teacherData.ownsCar,
                        phoneNumber: teacherData.phoneNumber,
                        academicDegree: teacherData.academicDegree,
                        educationType: teacherData.educationType,
                        specialization: teacherData.specialization,
                        university: teacherData.university,
                        yearsOfExperience: teacherData.yearsOfExperience,
                        wamdNumber: teacherData.wamdNumber,
                        academicYearId: teacherData.academicYearId,
                        grades,
                        isActive: (_a = teacherData.isActive) !== null && _a !== void 0 ? _a : true,
                    },
                });
                // Create zone relationships - now using zoneAssignmentGroupId
                if (zoneToZoneGroupIds && zoneToZoneGroupIds.length > 0) {
                    await tx.teacherZone.createMany({
                        data: zoneToZoneGroupIds.map((zoneAssignmentGroupId) => ({
                            teacherId: teacher.id,
                            zoneAssignmentGroupId, // Using zoneAssignmentGroupId to match the updated schema
                        })),
                    });
                }
                // Create teaching certifications
                if (teachingCertifications && teachingCertifications.length > 0) {
                    await tx.teachingCertification.createMany({
                        data: teachingCertifications.map((cert) => ({
                            teacherId: teacher.id,
                            file: cert.file,
                        })),
                    });
                }
                // Create subject-grade-price mappings
                if (subjectGrades && subjectGrades.length > 0) {
                    await tx.teacherSubjectGrade.createMany({
                        data: subjectGrades.map((sg) => ({
                            teacherId: teacher.id,
                            subjectId: sg.subjectId,
                            grade: sg.grade,
                            price: sg.price,
                        })),
                    });
                }
                // Create availability records
                if (availability && availability.length > 0) {
                    await tx.teacherAvailability.createMany({
                        data: availability.map((a) => ({
                            teacherId: teacher.id,
                            semesterId: a.semesterId,
                            day: a.day,
                            startTime: a.startTime,
                            endTime: a.endTime,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createTeacher", error);
        }
    }
    async updateTeacher(id, data) {
        try {
            const { zoneToZoneGroupIds, // These are now zoneAssignmentGroupIds but we keep the param name
            teachingCertifications, subjectGrades, availability, grades, academicYearId } = data, teacherData = __rest(data, ["zoneToZoneGroupIds", "teachingCertifications", "subjectGrades", "availability", "grades", "academicYearId"]);
            await this.prisma.$transaction(async (tx) => {
                // Update the teacher record
                const updateData = Object.assign({}, teacherData);
                // Handle academicYearId separately if it exists
                if (academicYearId) {
                    updateData.academicYearId = academicYearId;
                }
                // Handle grades if they exist
                if (grades) {
                    updateData.grades = grades;
                }
                await tx.teacher.update({
                    where: { id },
                    data: updateData,
                });
                // Update zone relationships if provided
                if (zoneToZoneGroupIds) {
                    // Delete existing relationships
                    await tx.teacherZone.deleteMany({
                        where: { teacherId: id },
                    });
                    // Create new relationships
                    if (zoneToZoneGroupIds.length > 0) {
                        await tx.teacherZone.createMany({
                            data: zoneToZoneGroupIds.map((zoneAssignmentGroupId) => ({
                                teacherId: id,
                                zoneAssignmentGroupId, // Use zoneAssignmentGroupId instead of zoneToZoneGroupId
                            })),
                        });
                    }
                }
                // Update teaching certifications if provided
                if (teachingCertifications) {
                    await tx.teachingCertification.deleteMany({
                        where: { teacherId: id },
                    });
                    if (teachingCertifications.length > 0) {
                        await tx.teachingCertification.createMany({
                            data: teachingCertifications.map((cert) => ({
                                teacherId: id,
                                file: cert.file,
                            })),
                        });
                    }
                }
                // Update subject-grade-price mappings if provided
                if (subjectGrades) {
                    await tx.teacherSubjectGrade.deleteMany({
                        where: { teacherId: id },
                    });
                    if (subjectGrades.length > 0) {
                        await tx.teacherSubjectGrade.createMany({
                            data: subjectGrades.map((sg) => ({
                                teacherId: id,
                                subjectId: sg.subjectId,
                                grade: sg.grade,
                                price: sg.price,
                            })),
                        });
                    }
                }
                // Update availability records if provided (smart update)
                if (availability) {
                    // Get existing availability records
                    const existingAvailability = await tx.teacherAvailability.findMany({
                        where: { teacherId: id },
                        select: { id: true },
                    });
                    const existingIds = new Set(existingAvailability.map((a) => a.id));
                    const providedIds = new Set(availability.filter((a) => a.id).map((a) => a.id));
                    // 1. Update or create availability records
                    for (const avail of availability) {
                        if (avail.id && existingIds.has(avail.id)) {
                            // Update existing record
                            await tx.teacherAvailability.update({
                                where: { id: avail.id },
                                data: {
                                    semesterId: avail.semesterId,
                                    day: avail.day,
                                    startTime: avail.startTime,
                                    endTime: avail.endTime,
                                },
                            });
                        }
                        else {
                            // Create new record
                            await tx.teacherAvailability.create({
                                data: {
                                    teacherId: id,
                                    semesterId: avail.semesterId,
                                    day: avail.day,
                                    startTime: avail.startTime,
                                    endTime: avail.endTime,
                                },
                            });
                        }
                    }
                    // 2. Delete unused availability records (only if not referenced)
                    const idsToDelete = Array.from(existingIds).filter((id) => !providedIds.has(id));
                    for (const availId of idsToDelete) {
                        // Check if this availability is referenced by any reservation classes
                        const referencedCount = await tx.educationScheduleReservationClass.count({
                            where: { teacherAvailabilityId: availId },
                        });
                        // Only delete if not referenced
                        if (referencedCount === 0) {
                            await tx.teacherAvailability.delete({
                                where: { id: availId },
                            });
                        }
                        // If referenced, keep it (don't delete)
                    }
                }
            });
        }
        catch (error) {
            this.handleError("updateTeacher", error);
        }
    }
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    academicYear: true,
                    zones: {
                        include: {
                            zoneAssignmentGroup: {
                                // Changed from zoneToZoneGroup to zoneAssignmentGroup
                                include: {
                                    zoneGroup: {
                                        include: {
                                            translations: {
                                                select: {
                                                    id: true,
                                                    languageId: true,
                                                    name: true,
                                                    zoneGroupId: true,
                                                    createdAt: true,
                                                    updatedAt: true,
                                                },
                                            },
                                        },
                                    },
                                    assignments: {
                                        // Include assignments to get related zones
                                        include: {
                                            zone: {
                                                include: {
                                                    translations: {
                                                        select: {
                                                            id: true,
                                                            languageId: true,
                                                            name: true,
                                                            zoneId: true,
                                                        },
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    teachingCertifications: true,
                    teacherSubjectGrades: {
                        include: {
                            subject: {
                                include: {
                                    SubjectTranslation: {
                                        select: {
                                            id: true,
                                            languageId: true,
                                            name: true,
                                            subjectId: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                    teacherAvailability: {
                        include: {
                            semester: true,
                        },
                    },
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    // Override findAll to include related entities but exclude language details
    async findAll(params) {
        try {
            const { page = 1, limit = 10, orderBy, search, searchFields = ["name", "nameAr", "civilId"], filters = {}, select, } = params || {};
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
            // Include translations for all related entities but exclude language details
            const includeClause = {
                academicYear: true,
                zones: {
                    include: {
                        zoneAssignmentGroup: {
                            // Changed from zoneToZoneGroup to zoneAssignmentGroup
                            include: {
                                zoneGroup: {
                                    include: {
                                        translations: {
                                            select: {
                                                id: true,
                                                languageId: true,
                                                name: true,
                                                zoneGroupId: true,
                                                createdAt: true,
                                                updatedAt: true,
                                            },
                                        },
                                    },
                                },
                                assignments: {
                                    // Include assignments to get related zones
                                    include: {
                                        zone: {
                                            include: {
                                                translations: {
                                                    select: {
                                                        id: true,
                                                        languageId: true,
                                                        name: true,
                                                        zoneId: true,
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                teachingCertifications: true,
                teacherSubjectGrades: {
                    include: {
                        subject: {
                            include: {
                                SubjectTranslation: {
                                    select: {
                                        id: true,
                                        languageId: true,
                                        name: true,
                                        subjectId: true,
                                    },
                                },
                            },
                        },
                    },
                },
                teacherAvailability: {
                    include: {
                        semester: true,
                    },
                },
            };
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
exports.TeacherRepository = TeacherRepository;
exports.TeacherRepository = TeacherRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], TeacherRepository);
//# sourceMappingURL=teacher.repository.js.map