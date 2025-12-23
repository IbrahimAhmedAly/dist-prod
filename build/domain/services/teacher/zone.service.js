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
exports.ZoneService = void 0;
const tsyringe_1 = require("tsyringe");
const zone_repository_1 = require("@/infrastructure/database/repositories/teacher/zone.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const zone_mapper_1 = require("@/domain/mappers/teacher/zone.mapper");
let ZoneService = class ZoneService {
    constructor(zoneRepository) {
        this.zoneRepository = zoneRepository;
    }
    async getAllZones(params) {
        try {
            // Default include to load translations
            const defaultInclude = {
                translations: true,
            };
            // Merge with any existing include params
            const mergedParams = Object.assign(Object.assign({}, params), { include: Object.assign(Object.assign({}, defaultInclude), ((params === null || params === void 0 ? void 0 : params.include) || {})) });
            const result = await this.zoneRepository.findAll(mergedParams);
            return Object.assign(Object.assign({}, result), { items: zone_mapper_1.ZoneMapper.toDtoArray(result.items) });
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zones.errors.retrieveFailed);
        }
    }
    async getAllZonesConsolidated() {
        try {
            // Get all zones without pagination (limit: -1)
            const params = {
                include: { translations: true },
                limit: -1, // Get all records
            };
            const result = await this.zoneRepository.findAll(params);
            // Map the entities to an array of ZoneDto objects
            const zones = result.items.map((zone) => {
                // Default English name from the main field
                let nameEn = zone.name;
                // Default to empty string for Arabic, will be overwritten if translation exists
                let nameAr = "";
                // Extract translations if available
                if (zone.translations && zone.translations.length > 0) {
                    // Find Arabic translation
                    const arTranslation = zone.translations.find((t) => t.languageId === "ar");
                    if (arTranslation) {
                        nameAr = arTranslation.name;
                    }
                }
                return {
                    id: zone.id,
                    nameEn: nameEn,
                    nameAr: nameAr,
                    createdAt: zone.createdAt,
                    updatedAt: zone.updatedAt,
                };
            });
            return {
                zones,
                createdAt: new Date(),
                updatedAt: new Date(),
            };
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zones.errors.retrieveFailed);
        }
    }
    async getZoneById(id) {
        try {
            const zone = await this.zoneRepository.findById(id);
            if (!zone) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.zones.errors.notFound);
            }
            return zone_mapper_1.ZoneMapper.toDto(zone);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.zones.errors.retrieveFailed);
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
exports.ZoneService = ZoneService;
exports.ZoneService = ZoneService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ZoneRepository")),
    __metadata("design:paramtypes", [zone_repository_1.ZoneRepository])
], ZoneService);
//# sourceMappingURL=zone.service.js.map