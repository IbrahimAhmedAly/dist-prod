"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntertainmentCategoryMapper = void 0;
class EntertainmentCategoryMapper {
    static toListItemDto(category) {
        const result = {
            id: category.id,
            name: category.name,
            isActive: category.isActive,
            createdAt: category.createdAt,
        };
        // Add translations if they exist
        if (category.translations && category.translations.length > 0) {
            result.translations = category.translations.map((t) => ({
                languageId: t.languageId,
                name: t.name,
            }));
        }
        // Add entertainment subjects if they exist
        if (category.entertainmentSubjects &&
            category.entertainmentSubjects.length > 0) {
            // Remove the ? operator from result.entertainmentSubjects
            result.entertainmentSubjects = category.entertainmentSubjects.map((s) => ({
                id: s.id,
                name: s.name,
                // Map ageGroups to match the new structure
                // ageGroups: s.ageGroups.map((ag) => ({
                //   id: ag.id,
                //   fromAge: ag.fromAge,
                //   toAge: ag.toAge,
                // })),
            }));
        }
        return result;
    }
    static toDetailDto(category) {
        return this.toListItemDto(category);
    }
    static toListDtoArray(categories) {
        return categories.map((category) => this.toListItemDto(category));
    }
}
exports.EntertainmentCategoryMapper = EntertainmentCategoryMapper;
//# sourceMappingURL=entertainment-category.mapper.js.map