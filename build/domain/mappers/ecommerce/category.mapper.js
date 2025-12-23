"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryMapper = void 0;
class CategoryMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            name: entity.name,
            image: entity.image,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            translations: entity.translations || [],
        };
    }
    static toDtoList(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
}
exports.CategoryMapper = CategoryMapper;
//# sourceMappingURL=category.mapper.js.map