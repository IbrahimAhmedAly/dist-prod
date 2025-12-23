"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoneGroupMapper = void 0;
class ZoneGroupMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            name: entity.name,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            translations: entity.translations || [],
        };
    }
    static toDtoArray(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
}
exports.ZoneGroupMapper = ZoneGroupMapper;
//# sourceMappingURL=zone-group.mapper.js.map