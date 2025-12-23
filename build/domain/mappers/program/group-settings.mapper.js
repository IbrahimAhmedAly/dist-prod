"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupSettingsMapper = void 0;
class GroupSettingsMapper {
    // Education Group Settings Mappers
    static toEducationListItemDto(entity) {
        var _a;
        return {
            id: entity.id,
            hall: {
                id: entity.hallId,
                name: ((_a = entity.hall) === null || _a === void 0 ? void 0 : _a.name) || "Unknown Hall",
            },
            firstSubGroup: entity.firstSubGroup,
            secondSubGroup: entity.secondSubGroup,
            groupCapacity: entity.groupCapacity,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
        };
    }
    static toEducationListItemDtoArray(entities) {
        return entities.map((entity) => this.toEducationListItemDto(entity));
    }
    static toEducationDetailDto(entity) {
        var _a, _b;
        return {
            id: entity.id,
            hall: {
                id: entity.hallId,
                name: ((_a = entity.hall) === null || _a === void 0 ? void 0 : _a.name) || "Unknown Hall",
            },
            defaultCapacity: ((_b = entity.hall) === null || _b === void 0 ? void 0 : _b.capacity) || 0,
            groupCapacity: entity.groupCapacity,
            firstSubGroup: entity.firstSubGroup,
            secondSubGroup: entity.secondSubGroup,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    // Entertainment Group Settings Mappers
    static toEntertainmentListItemDto(entity) {
        var _a;
        return {
            id: entity.id,
            hall: {
                id: entity.hallId,
                name: ((_a = entity.hall) === null || _a === void 0 ? void 0 : _a.name) || "Unknown Hall",
            },
            firstSubGroup: entity.firstSubGroup,
            secondSubGroup: entity.secondSubGroup,
            groupCapacity: entity.groupCapacity,
            supervisorSpan: entity.supervisorSpan,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
        };
    }
    static toEntertainmentListItemDtoArray(entities) {
        return entities.map((entity) => this.toEntertainmentListItemDto(entity));
    }
    static toEntertainmentDetailDto(entity) {
        var _a, _b;
        return {
            id: entity.id,
            hall: {
                id: entity.hallId,
                name: ((_a = entity.hall) === null || _a === void 0 ? void 0 : _a.name) || "Unknown Hall",
            },
            defaultCapacity: ((_b = entity.hall) === null || _b === void 0 ? void 0 : _b.capacity) || 0,
            groupCapacity: entity.groupCapacity,
            firstSubGroup: entity.firstSubGroup,
            secondSubGroup: entity.secondSubGroup,
            supervisorSpan: entity.supervisorSpan,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
}
exports.GroupSettingsMapper = GroupSettingsMapper;
//# sourceMappingURL=group-settings.mapper.js.map