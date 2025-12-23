"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminUserMapper = void 0;
class AdminUserMapper {
    static toDto(entity, role) {
        return {
            id: entity.id,
            name: entity.name,
            email: entity.email,
            phoneNumber: entity.phoneNumber,
            roleId: entity.roleId,
            role,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoList(entities, roles) {
        return entities.map((entity) => this.toDto(entity, roles.get(entity.roleId)));
    }
}
exports.AdminUserMapper = AdminUserMapper;
//# sourceMappingURL=admin-user.mapper.js.map