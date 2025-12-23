"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubjectMapper = void 0;
class SubjectMapper {
    static toListItemDto(subject) {
        const result = {
            id: subject.id,
            name: subject.name,
            educationType: subject.educationType,
            grades: subject.grades,
        };
        if (subject.image) {
            result.image = subject.image;
        }
        // Explicitly add translations to the result
        if (subject.translations && subject.translations.length > 0) {
            result.translations = subject.translations.map((translation) => ({
                languageId: translation.languageId,
                name: translation.name,
            }));
        }
        return result;
    }
    static toDetailDto(subject) {
        return this.toListItemDto(subject);
    }
    static toListDtoArray(subjects) {
        return subjects.map((subject) => this.toListItemDto(subject));
    }
}
exports.SubjectMapper = SubjectMapper;
//# sourceMappingURL=subject.mapper.js.map