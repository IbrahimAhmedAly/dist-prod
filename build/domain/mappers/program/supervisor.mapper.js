"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupervisorMapper = void 0;
class SupervisorMapper {
    static toListItemDto(entity, lang) {
        var _a;
        const supervisorTypeName = this.getLocalizedSupervisorTypeName(entity, lang || "en");
        return {
            id: entity.id,
            employeeName: ((_a = entity.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
            supervisorTypeName: supervisorTypeName,
            numberOfStudents: entity.numberOfStudents,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
        };
    }
    static toListItemDtoArray(entities, lang) {
        return entities.map((entity) => this.toListItemDto(entity, lang));
    }
    static toDetailDto(entity, lang) {
        var _a;
        // Get localized supervisor type name
        const supervisorTypeName = this.getLocalizedSupervisorTypeName(entity, lang || "en");
        return {
            id: entity.id,
            employeeId: entity.employeeId,
            employeeName: ((_a = entity.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
            supervisorTypeId: entity.supervisorTypeId,
            supervisorTypeName: supervisorTypeName,
            numberOfStudents: entity.numberOfStudents,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    // Helper method to get localized supervisor type name
    static getLocalizedSupervisorTypeName(entity, lang) {
        if (!entity.supervisorType) {
            return "";
        }
        if (!entity.supervisorType.translations ||
            entity.supervisorType.translations.length === 0) {
            return entity.supervisorType.name;
        }
        const translation = entity.supervisorType.translations.find((t) => { var _a; return ((_a = t.language) === null || _a === void 0 ? void 0 : _a.code) === lang; });
        return translation ? translation.name : entity.supervisorType.name;
    }
}
exports.SupervisorMapper = SupervisorMapper;
//# sourceMappingURL=supervisor.mapper.js.map