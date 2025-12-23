"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacilityMapper = void 0;
class FacilityMapper {
    static toDto(entity, branches) {
        var _a;
        return {
            id: entity.id,
            type: entity.type,
            plan: entity.plan,
            scheduledTime: entity.scheduledTime,
            isActive: entity.isActive,
            branches: branches,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            translations: (_a = entity.translations) === null || _a === void 0 ? void 0 : _a.map((translation) => ({
                languageId: translation.languageId,
                type: translation.type,
            })),
        };
    }
    static toDtoList(entities, branchesMap) {
        return entities.map((entity) => this.toDto(entity, branchesMap.get(entity.id) || []));
    }
}
exports.FacilityMapper = FacilityMapper;
//# sourceMappingURL=facility.mapper.js.map