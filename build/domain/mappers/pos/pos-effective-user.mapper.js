"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POSEffectiveUserMapper = void 0;
class POSEffectiveUserMapper {
    static toListItemDto(entity) {
        var _a, _b;
        return {
            id: entity.id,
            employeeName: ((_a = entity.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
            posName: ((_b = entity.pos) === null || _b === void 0 ? void 0 : _b.name) || "",
            email: entity.email,
            phoneNumber: entity.phoneNumber,
            username: entity.username,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toListItemDtoArray(entities) {
        return entities.map((entity) => this.toListItemDto(entity));
    }
    static toDetailDto(entity) {
        var _a, _b;
        return {
            id: entity.id,
            employeeId: entity.employeeId,
            employeeName: ((_a = entity.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
            posId: entity.posId,
            posName: ((_b = entity.pos) === null || _b === void 0 ? void 0 : _b.name) || "",
            email: entity.email,
            phoneNumber: entity.phoneNumber,
            username: entity.username,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
}
exports.POSEffectiveUserMapper = POSEffectiveUserMapper;
//# sourceMappingURL=pos-effective-user.mapper.js.map