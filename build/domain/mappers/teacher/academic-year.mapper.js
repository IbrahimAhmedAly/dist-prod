"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademicYearMapper = void 0;
class AcademicYearMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            year: entity.year,
            numberOfSemesters: entity.numberOfSemesters,
            educationType: entity.educationType,
            isActive: entity.isActive,
            isStarted: entity.isStarted,
            isFinished: entity.isFinished,
            startedAt: entity.startedAt,
            finishedAt: entity.finishedAt,
            semesters: entity.semesters
                ? entity.semesters.map((semester) => this.semesterToDto(semester))
                : [],
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static semesterToDto(entity) {
        return {
            id: entity.id,
            semesterNumber: entity.semesterNumber,
            nameEn: entity.nameEn,
            nameAr: entity.nameAr,
            startDate: entity.startDate,
            endDate: entity.endDate,
            examNightsStartDate: entity.examNightsStartDate,
            examNightsEndDate: entity.examNightsEndDate,
            finalRevisionStartDate: entity.finalRevisionStartDate,
            finalRevisionEndDate: entity.finalRevisionEndDate,
        };
    }
    static toDtoArray(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
}
exports.AcademicYearMapper = AcademicYearMapper;
//# sourceMappingURL=academic-year.mapper.js.map