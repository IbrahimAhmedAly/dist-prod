"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VariantMapper = void 0;
class VariantMapper {
    static toDto(entity) {
        const groupedAttributes = {};
        entity.attributes.forEach((attr) => {
            if (!groupedAttributes[attr.type]) {
                groupedAttributes[attr.type] = [];
            }
            groupedAttributes[attr.type].push({
                id: attr.id,
                name: attr.name,
                nameAr: attr.nameAr,
                colorCode: attr.type === "color" ? attr.colorCode : undefined,
            });
        });
        return {
            id: entity.id,
            categoryId: entity.categoryId,
            category: entity.category
                ? {
                    id: entity.category.id,
                    name: entity.category.name,
                }
                : undefined,
            variantTypes: entity.variantTypes,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            attributesByType: groupedAttributes, // Grouped attributes
            attributes: [],
        };
    }
    static toDtoList(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
}
exports.VariantMapper = VariantMapper;
//# sourceMappingURL=variant.mapper.js.map