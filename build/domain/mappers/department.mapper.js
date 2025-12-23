"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepartmentMapper = void 0;
class DepartmentMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            name: entity.name,
            organization: {
                id: entity.organization.id,
                name: entity.organization.legalName,
            },
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoList(entities) {
        return entities.map(this.toDto);
    }
}
exports.DepartmentMapper = DepartmentMapper;
//# sourceMappingURL=department.mapper.js.map