"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoneToZoneGroupMapper = void 0;
class ZoneToZoneGroupMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            zoneId: entity.zoneId,
            zoneGroupId: entity.zoneGroupId,
            assignmentGroupId: entity.assignmentGroupId,
            zone: entity.zone,
            zoneGroup: entity.zoneGroup,
            assignmentGroup: entity.assignmentGroup,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoArray(entities) {
        return entities.map((entity) => this.toDto(entity));
    }
    static toUIFriendlyGroupedDto(entities) {
        // Group entities by zoneGroupId
        const groupedMap = new Map();
        // First, organize by zoneGroupId
        for (const entity of entities) {
            if (!entity.zone || !entity.zoneGroup)
                continue;
            const key = entity.zoneGroupId;
            if (!groupedMap.has(key)) {
                groupedMap.set(key, {
                    zoneGroup: entity.zoneGroup,
                    zones: [],
                });
            }
            // Add zone to the group's zones array
            const group = groupedMap.get(key);
            group.zones.push(entity.zone);
        }
        // Convert map to array with UI-friendly format
        return Array.from(groupedMap.entries()).map(([groupId, data]) => {
            var _a, _b;
            // Find Arabic translation for zone group
            const zoneGroupNameAr = ((_b = (_a = data.zoneGroup.translations) === null || _a === void 0 ? void 0 : _a.find((t) => t.languageId === "ar")) === null || _b === void 0 ? void 0 : _b.name) ||
                "";
            // Collect all zone names and Arabic translations
            const zoneNames = [];
            const zoneNamesAr = [];
            const zoneIds = [];
            data.zones.forEach((zone) => {
                var _a, _b;
                zoneNames.push(zone.name);
                zoneIds.push(zone.id);
                // Find Arabic translation for this zone
                const zoneNameAr = ((_b = (_a = zone.translations) === null || _a === void 0 ? void 0 : _a.find((t) => t.languageId === "ar")) === null || _b === void 0 ? void 0 : _b.name) || "";
                zoneNamesAr.push(zoneNameAr);
            });
            return {
                id: groupId,
                zoneGroupName: data.zoneGroup.name,
                zoneGroupNameAr: zoneGroupNameAr,
                zoneNames: zoneNames,
                zoneNamesAr: zoneNamesAr,
                zoneIds: zoneIds,
                isActive: data.zoneGroup.isActive || false,
                createdAt: data.zoneGroup.createdAt,
                updatedAt: data.zoneGroup.updatedAt,
            };
        });
    }
}
exports.ZoneToZoneGroupMapper = ZoneToZoneGroupMapper;
//# sourceMappingURL=zone-to-zone-group.mapper.js.map