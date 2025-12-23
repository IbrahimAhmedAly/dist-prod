"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherMapper = void 0;
class TeacherMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            teacherId: entity.teacherId,
            email: entity.email,
            name: entity.name,
            nameAr: entity.nameAr,
            civilId: entity.civilId,
            nationality: entity.nationality,
            gender: entity.gender,
            ownsCar: entity.ownsCar,
            phoneNumber: entity.phoneNumber,
            academicDegree: entity.academicDegree,
            educationType: entity.educationType,
            specialization: entity.specialization,
            university: entity.university,
            yearsOfExperience: entity.yearsOfExperience,
            wamdNumber: entity.wamdNumber,
            isActive: entity.isActive,
            academicYearId: entity.academicYearId,
            grades: entity.grades || [],
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            // Map academic year
            academicYear: entity.academicYear
                ? {
                    id: entity.academicYear.id,
                    year: entity.academicYear.year,
                    numberOfSemesters: entity.academicYear.numberOfSemesters,
                    educationType: entity.academicYear.educationType,
                    isActive: entity.academicYear.isActive,
                    isStarted: entity.academicYear.isStarted,
                    isFinished: entity.academicYear.isFinished,
                    startedAt: entity.academicYear.startedAt,
                    finishedAt: entity.academicYear.finishedAt,
                }
                : undefined,
            // Map zones with translations
            zones: (entity.zones || []).map((zone) => {
                var _a;
                // Extract zone info from zoneAssignmentGroup's assignments
                const zoneAssignmentGroup = zone.zoneAssignmentGroup;
                const zoneGroup = zoneAssignmentGroup === null || zoneAssignmentGroup === void 0 ? void 0 : zoneAssignmentGroup.zoneGroup;
                // Find the first zone from assignments to maintain backward compatibility in the API
                const firstAssignment = (_a = zoneAssignmentGroup === null || zoneAssignmentGroup === void 0 ? void 0 : zoneAssignmentGroup.assignments) === null || _a === void 0 ? void 0 : _a[0];
                const zoneInfo = firstAssignment === null || firstAssignment === void 0 ? void 0 : firstAssignment.zone;
                return {
                    id: zone.id,
                    zoneToZoneGroup: {
                        id: zone.zoneAssignmentGroupId, // Map to the assignment group ID
                        zone: {
                            id: (zoneInfo === null || zoneInfo === void 0 ? void 0 : zoneInfo.id) || "",
                            name: (zoneInfo === null || zoneInfo === void 0 ? void 0 : zoneInfo.name) || "",
                            translations: (zoneInfo === null || zoneInfo === void 0 ? void 0 : zoneInfo.translations) || [],
                        },
                        zoneGroup: {
                            id: (zoneGroup === null || zoneGroup === void 0 ? void 0 : zoneGroup.id) || "",
                            name: (zoneGroup === null || zoneGroup === void 0 ? void 0 : zoneGroup.name) || "",
                            translations: (zoneGroup === null || zoneGroup === void 0 ? void 0 : zoneGroup.translations) || [],
                        },
                    },
                };
            }),
            // Map teaching certifications
            teachingCertifications: (entity.teachingCertifications || []).map((cert) => ({
                id: cert.id,
                file: cert.file,
            })),
            // Map teacher subject grades with SubjectTranslation
            teacherSubjectGrades: (entity.teacherSubjectGrades || []).map((sg) => {
                var _a, _b;
                return ({
                    id: sg.id,
                    subject: {
                        id: sg.subjectId,
                        name: ((_a = sg.subject) === null || _a === void 0 ? void 0 : _a.name) || "",
                        // Map SubjectTranslation to translations
                        translations: (((_b = sg.subject) === null || _b === void 0 ? void 0 : _b.SubjectTranslation) || []).map((t) => ({
                            languageId: t.languageId,
                            name: t.name,
                        })),
                    },
                    grade: sg.grade,
                    price: Number(sg.price),
                });
            }),
            // Map teacher availability
            teacherAvailability: (entity.teacherAvailability || []).map((avail) => {
                var _a, _b, _c, _d;
                return ({
                    id: avail.id,
                    semester: {
                        id: avail.semesterId,
                        nameEn: ((_a = avail.semester) === null || _a === void 0 ? void 0 : _a.nameEn) || "",
                        nameAr: ((_b = avail.semester) === null || _b === void 0 ? void 0 : _b.nameAr) || "",
                        startDate: ((_c = avail.semester) === null || _c === void 0 ? void 0 : _c.startDate) || new Date(),
                        endDate: ((_d = avail.semester) === null || _d === void 0 ? void 0 : _d.endDate) || new Date(),
                    },
                    day: avail.day,
                    startTime: avail.startTime,
                    endTime: avail.endTime,
                });
            }),
        };
    }
    static toDtoArray(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
    // For the getAll endpoint, we only return limited data
    static toSimpleDto(entity) {
        return {
            id: entity.id,
            teacherId: entity.teacherId,
            name: entity.name,
            nameAr: entity.nameAr,
            grades: entity.grades || [],
            // Map zones with translations - keeping the zoneToZoneGroup structure for API compatibility
            zones: (entity.zones || []).map((zone) => {
                var _a;
                // Extract zone info from zoneAssignmentGroup's assignments
                const zoneAssignmentGroup = zone.zoneAssignmentGroup;
                const zoneGroup = zoneAssignmentGroup === null || zoneAssignmentGroup === void 0 ? void 0 : zoneAssignmentGroup.zoneGroup;
                // Find the first zone from assignments to maintain backward compatibility in the API
                const firstAssignment = (_a = zoneAssignmentGroup === null || zoneAssignmentGroup === void 0 ? void 0 : zoneAssignmentGroup.assignments) === null || _a === void 0 ? void 0 : _a[0];
                const zoneInfo = firstAssignment === null || firstAssignment === void 0 ? void 0 : firstAssignment.zone;
                return {
                    id: zone.id,
                    zoneToZoneGroup: {
                        id: zone.zoneAssignmentGroupId, // Map to the assignment group ID
                        zone: {
                            id: (zoneInfo === null || zoneInfo === void 0 ? void 0 : zoneInfo.id) || "",
                            name: (zoneInfo === null || zoneInfo === void 0 ? void 0 : zoneInfo.name) || "",
                            translations: (zoneInfo === null || zoneInfo === void 0 ? void 0 : zoneInfo.translations) || [],
                        },
                        zoneGroup: {
                            id: (zoneGroup === null || zoneGroup === void 0 ? void 0 : zoneGroup.id) || "",
                            name: (zoneGroup === null || zoneGroup === void 0 ? void 0 : zoneGroup.name) || "",
                            translations: (zoneGroup === null || zoneGroup === void 0 ? void 0 : zoneGroup.translations) || [],
                        },
                    },
                };
            }),
            // Map subjects with SubjectTranslation
            subjects: (entity.teacherSubjectGrades || []).map((sg) => {
                var _a, _b;
                return ({
                    subject: {
                        id: sg.subjectId,
                        name: ((_a = sg.subject) === null || _a === void 0 ? void 0 : _a.name) || "",
                        // Map SubjectTranslation to translations
                        translations: (((_b = sg.subject) === null || _b === void 0 ? void 0 : _b.SubjectTranslation) || []).map((t) => ({
                            languageId: t.languageId,
                            name: t.name,
                        })),
                    },
                    grade: sg.grade,
                    price: Number(sg.price),
                });
            }),
        };
    }
    static toSimpleDtoArray(entities) {
        return entities.map((entity) => this.toSimpleDto(entity));
    }
}
exports.TeacherMapper = TeacherMapper;
//# sourceMappingURL=teacher.mapper.js.map