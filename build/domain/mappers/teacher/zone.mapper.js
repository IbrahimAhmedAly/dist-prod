"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoneMapper = void 0;
class ZoneMapper {
    // This method now returns a ZoneDto, not a ZoneListDto
    static toDto(entity) {
        // Default English name from the main field
        let nameEn = entity.name;
        // Default to empty string for Arabic, will be overwritten if translation exists
        let nameAr = "";
        // Extract translations if available
        if (entity.translations && entity.translations.length > 0) {
            // Find Arabic translation
            const arTranslation = entity.translations.find((t) => t.languageId === "ar");
            if (arTranslation) {
                nameAr = arTranslation.name;
            }
        }
        return {
            id: entity.id,
            nameEn: nameEn,
            nameAr: nameAr,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoArray(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
    // This method no longer needed, since we use getAllZonesConsolidated for ZoneListDto
    static toListDtoArray(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
}
exports.ZoneMapper = ZoneMapper;
//# sourceMappingURL=zone.mapper.js.map