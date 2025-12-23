"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntertainmentSubjectMapper = void 0;
class EntertainmentSubjectMapper {
    static toListItemDto(subject) {
        const dto = {
            id: subject.id,
            name: subject.name,
            ageGroups: subject.ageGroups.map((ageGroup) => ({
                id: ageGroup.id,
                fromAge: ageGroup.fromAge,
                toAge: ageGroup.toAge,
            })),
            gender: subject.gender,
            isActive: subject.isActive,
            createdAt: subject.createdAt,
            updatedAt: subject.updatedAt,
        };
        // Add translations if available
        if (subject.translations && subject.translations.length > 0) {
            dto.translations = subject.translations.map((t) => ({
                languageId: t.languageId,
                name: t.name,
            }));
        }
        return dto;
    }
    static toDetailDto(subject) {
        // For now, the detail DTO is the same as list item DTO
        return this.toListItemDto(subject);
    }
    static toListDtoArray(subjects) {
        return subjects.map((subject) => this.toListItemDto(subject));
    }
}
exports.EntertainmentSubjectMapper = EntertainmentSubjectMapper;
//# sourceMappingURL=entertainment-subject.mapper.js.map