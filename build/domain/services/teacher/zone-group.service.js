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
exports.ZoneGroupService = void 0;
const tsyringe_1 = require("tsyringe");
const zone_group_repository_1 = require("@/infrastructure/database/repositories/teacher/zone-group.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const zone_group_mapper_1 = require("@/domain/mappers/teacher/zone-group.mapper");
const translationValidators_1 = require("@/utils/validators/translationValidators");
let ZoneGroupService = class ZoneGroupService {
    constructor(zoneGroupRepository) {
        this.zoneGroupRepository = zoneGroupRepository;
    }
    async createZoneGroup(data) {
        try {
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Create zone group with translations
            await this.zoneGroupRepository.createZoneGroup(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneGroups.errors.createFailed);
        }
    }
    async updateZoneGroup(id, data) {
        try {
            const exists = await this.zoneGroupRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zoneGroups.errors.notFound);
            }
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Update zone group with translations
            await this.zoneGroupRepository.updateZoneGroup(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneGroups.errors.updateFailed);
        }
    }
    async deleteZoneGroup(id) {
        try {
            const exists = await this.zoneGroupRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zoneGroups.errors.notFound);
            }
            await this.zoneGroupRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneGroups.errors.deleteFailed);
        }
    }
    async getAllZoneGroups(params) {
        try {
            // Default include to load translations
            const defaultInclude = {
                translations: true,
            };
            // Merge with any existing include params
            const mergedParams = Object.assign(Object.assign({}, params), { include: Object.assign(Object.assign({}, defaultInclude), ((params === null || params === void 0 ? void 0 : params.include) || {})) });
            const result = await this.zoneGroupRepository.findAll(mergedParams);
            return Object.assign(Object.assign({}, result), { items: zone_group_mapper_1.ZoneGroupMapper.toDtoArray(result.items) });
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneGroups.errors.retrieveFailed);
        }
    }
    async getZoneGroupById(id) {
        try {
            const zoneGroup = await this.zoneGroupRepository.findById(id);
            if (!zoneGroup) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zoneGroups.errors.notFound);
            }
            return zone_group_mapper_1.ZoneGroupMapper.toDto(zoneGroup);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zoneGroups.errors.retrieveFailed);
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
exports.ZoneGroupService = ZoneGroupService;
exports.ZoneGroupService = ZoneGroupService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ZoneGroupRepository")),
    __metadata("design:paramtypes", [zone_group_repository_1.ZoneGroupRepository])
], ZoneGroupService);
//# sourceMappingURL=zone-group.service.js.map