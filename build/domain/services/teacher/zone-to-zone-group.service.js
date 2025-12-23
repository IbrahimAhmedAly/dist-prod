"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoneToZoneGroupService = void 0;
const tsyringe_1 = require("tsyringe");
const zone_to_zone_group_repository_1 = require("@/infrastructure/database/repositories/teacher/zone-to-zone-group.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const zone_repository_1 = require("@/infrastructure/database/repositories/teacher/zone.repository");
const zone_group_repository_1 = require("@/infrastructure/database/repositories/teacher/zone-group.repository");
let ZoneToZoneGroupService = class ZoneToZoneGroupService {
    constructor(zoneToZoneGroupRepository, zoneRepository, zoneGroupRepository) {
        this.zoneToZoneGroupRepository = zoneToZoneGroupRepository;
        this.zoneRepository = zoneRepository;
        this.zoneGroupRepository = zoneGroupRepository;
    }
    async createZoneToZoneGroup(data) {
        try {
            // Convert single mapping to array for unified processing
            const mappings = Array.isArray(data) ? data : [data];
            // Validate all zoneGroupIds and zoneIds exist
            for (const mapping of mappings) {
                // Validate zoneGroupId exists
                const zoneGroupExists = await this.zoneGroupRepository.findById(mapping.zoneGroupId);
                if (!zoneGroupExists) {
                    throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zoneGroups.errors.notFound);
                }
                // Validate all zoneIds exist
                for (const zoneId of mapping.zoneIds) {
                    const zoneExists = await this.zoneRepository.findById(zoneId);
                    if (!zoneExists) {
                        throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zones.errors.notFound);
                    }
                }
            }
            // Create zone-to-zone-group mappings
            await this.zoneToZoneGroupRepository.createZoneToZoneGroup(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneToZoneGroups.errors.createFailed);
        }
    }
    async updateZoneToZoneGroup(zoneGroupId, data) {
        try {
            // Validate zoneGroupId exists
            const zoneGroupExists = await this.zoneGroupRepository.findById(zoneGroupId);
            if (!zoneGroupExists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zoneGroups.errors.notFound);
            }
            // Validate all zoneIds exist if provided
            if (data.zoneIds) {
                for (const zoneId of data.zoneIds) {
                    const zoneExists = await this.zoneRepository.findById(zoneId);
                    if (!zoneExists) {
                        throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zones.errors.notFound);
                    }
                }
            }
            // Update zone-to-zone-group mappings
            await this.zoneToZoneGroupRepository.updateZoneToZoneGroup(zoneGroupId, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneToZoneGroups.errors.updateFailed);
        }
    }
    async deleteZoneToZoneGroup(id) {
        try {
            await this.zoneToZoneGroupRepository.deleteZoneAssignment(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneToZoneGroups.errors.deleteFailed);
        }
    }
    async getAllZoneToZoneGroupsGrouped(params) {
        try {
            // Get all assignment groups with their related data
            const result = await this.zoneToZoneGroupRepository.getAssignmentGroups(params);
            // Transform to the expected format
            const groupedItems = result.items.map((assignmentGroup) => {
                var _a, _b;
                // Extract zoneGroup data
                const zoneGroup = assignmentGroup.zoneGroup;
                // Find Arabic translation for zone group
                const zoneGroupNameAr = ((_b = (_a = zoneGroup.translations) === null || _a === void 0 ? void 0 : _a.find((t) => t.languageId === "ar")) === null || _b === void 0 ? void 0 : _b.name) || "";
                // Collect zone information
                const zoneNames = [];
                const zoneNamesAr = [];
                const zoneIds = [];
                // Process each assignment (zone-to-zone-group mapping)
                assignmentGroup.assignments.forEach((assignment) => {
                    var _a, _b;
                    const zone = assignment.zone;
                    if (zone) {
                        zoneNames.push(zone.name);
                        zoneIds.push(zone.id);
                        // Find Arabic translation for this zone
                        const zoneNameAr = ((_b = (_a = zone.translations) === null || _a === void 0 ? void 0 : _a.find((t) => t.languageId === "ar")) === null || _b === void 0 ? void 0 : _b.name) || "";
                        zoneNamesAr.push(zoneNameAr);
                    }
                });
                // Return data in the expected format - use assignmentGroup.id as the id
                return {
                    id: assignmentGroup.id, // Use assignment group ID, not zoneGroup.id
                    zoneGroupName: zoneGroup.name,
                    zoneGroupNameAr: zoneGroupNameAr,
                    zoneNames,
                    zoneNamesAr,
                    zoneIds,
                    isActive: zoneGroup.isActive || false,
                    createdAt: assignmentGroup.createdAt,
                    updatedAt: assignmentGroup.updatedAt,
                };
            });
            // Return the result with transformed items
            return Object.assign(Object.assign({}, result), { items: groupedItems });
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneToZoneGroups.errors.retrieveFailed);
        }
    }
    /**
     * Standardized error handling for service methods
     */
    handleServiceError(error, defaultMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        throw ApplicationError_1.ApplicationError.Internal(defaultMessage);
    }
};
exports.ZoneToZoneGroupService = ZoneToZoneGroupService;
exports.ZoneToZoneGroupService = ZoneToZoneGroupService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ZoneToZoneGroupRepository")),
    __param(1, (0, tsyringe_1.inject)("ZoneRepository")),
    __param(2, (0, tsyringe_1.inject)("ZoneGroupRepository")),
    __metadata("design:paramtypes", [zone_to_zone_group_repository_1.ZoneToZoneGroupRepository,
        zone_repository_1.ZoneRepository,
        zone_group_repository_1.ZoneGroupRepository])
], ZoneToZoneGroupService);
//# sourceMappingURL=zone-to-zone-group.service.js.map