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
exports.FacilityService = void 0;
const tsyringe_1 = require("tsyringe");
const facility_repository_1 = require("@/infrastructure/database/repositories/admin/facility.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const facility_mapper_1 = require("@/domain/mappers/facility.mapper");
const translationValidators_1 = require("@/utils/validators/translationValidators");
let FacilityService = class FacilityService {
    constructor(facilityRepository) {
        this.facilityRepository = facilityRepository;
    }
    async createFacility(data) {
        var _a;
        try {
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Prepare facility data
            const facilityData = {
                type: data.type,
                plan: data.plan,
                scheduledTime: data.scheduledTime,
                isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true,
            };
            // Create facility with translations and branch associations
            await this.facilityRepository.createFacility(facilityData, data.branchIds, data.translations);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.facilities.errors.createFailed);
        }
    }
    async updateFacility(id, data) {
        try {
            const exists = await this.facilityRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.facilities.errors.notFound);
            }
            // Validate translations if provided
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Update facility with translations
            await this.facilityRepository.updateFacility(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.facilities.errors.updateFailed);
        }
    }
    async deleteFacility(id) {
        try {
            const exists = await this.facilityRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.facilities.errors.notFound);
            }
            await this.facilityRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.facilities.errors.deleteFailed);
        }
    }
    async getAllFacilities(page = 1, limit = 10) {
        try {
            // Create params object for findAll
            const params = {
                page,
                limit,
            };
            // Get paginated facilities
            const result = await this.facilityRepository.findAll(params);
            // If no facilities found, return empty array with pagination
            if (result.items.length === 0) {
                return {
                    items: [],
                    pagination: {
                        page: result.page,
                        limit: result.limit,
                        totalItems: result.total,
                        totalPages: result.totalPages,
                    },
                };
            }
            // Get all facility IDs
            const facilityIds = result.items.map((facility) => facility.id);
            // Get branches for all facilities
            const branchesMap = await this.facilityRepository.getBranchesByFacilityIds(facilityIds);
            // Map entities to DTOs with branches
            const facilities = facility_mapper_1.FacilityMapper.toDtoList(result.items, branchesMap);
            return {
                items: facilities,
                pagination: {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                },
            };
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.facilities.errors.retrieveFailed);
        }
    }
    async getFacilityById(id) {
        try {
            const facility = await this.facilityRepository.findById(id);
            if (!facility) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.facilities.errors.notFound);
            }
            // Get branches for this facility
            const branchesMap = await this.facilityRepository.getBranchesByFacilityIds([id]);
            const branches = branchesMap.get(id) || [];
            return facility_mapper_1.FacilityMapper.toDto(facility, branches);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.facilities.errors.retrieveFailed);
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
exports.FacilityService = FacilityService;
exports.FacilityService = FacilityService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("FacilityRepository")),
    __metadata("design:paramtypes", [facility_repository_1.FacilityRepository])
], FacilityService);
//# sourceMappingURL=facility.service.js.map