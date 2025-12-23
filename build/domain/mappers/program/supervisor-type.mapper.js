"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupervisorTypeMapper = void 0;
class SupervisorTypeMapper {
    static toListItemDto(entity, lang) {
        // Find translation for the requested language or default to English
        const localized = this.getLocalizedName(entity, lang || "en");
        return {
            id: entity.id,
            name: localized,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
        };
    }
    static toListItemDtoArray(entities, lang) {
        return entities.map((entity) => this.toListItemDto(entity, lang));
    }
    static toDetailDto(entity, lang) {
        return {
            id: entity.id,
            name: entity.name,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            translations: (entity.translations || []).map((translation) => {
                var _a;
                return ({
                    languageId: translation.languageId,
                    languageCode: ((_a = translation.language) === null || _a === void 0 ? void 0 : _a.code) || "",
                    name: translation.name,
                });
            }),
        };
    }
    // Helper method to get localized name based on language
    static getLocalizedName(entity, lang) {
        if (!entity.translations || entity.translations.length === 0) {
            return entity.name;
        }
        const translation = entity.translations.find((t) => { var _a; return ((_a = t.language) === null || _a === void 0 ? void 0 : _a.code) === lang; });
        return translation ? translation.name : entity.name;
    }
}
exports.SupervisorTypeMapper = SupervisorTypeMapper;
//# sourceMappingURL=supervisor-type.mapper.js.map