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
exports.GroupSettingsService = void 0;
const tsyringe_1 = require("tsyringe");
const education_group_settings_repository_1 = require("@/infrastructure/database/repositories/program/education-group-settings.repository");
const entertainment_group_settings_repository_1 = require("@/infrastructure/database/repositories/program/entertainment-group-settings.repository");
const hall_repository_1 = require("@/infrastructure/database/repositories/admin/hall.repository");
const group_settings_mapper_1 = require("@/domain/mappers/program/group-settings.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const pagination_helper_1 = require("@/utils/helpers/pagination.helper");
let GroupSettingsService = class GroupSettingsService {
    constructor(educationGroupSettingsRepository, entertainmentGroupSettingsRepository, hallRepository) {
        this.educationGroupSettingsRepository = educationGroupSettingsRepository;
        this.entertainmentGroupSettingsRepository = entertainmentGroupSettingsRepository;
        this.hallRepository = hallRepository;
    }
    // Education Group Settings Methods
    async createEducationGroupSettings(data) {
        try {
            const hall = await this.hallRepository.findById(data.hallId);
            if (!hall) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.halls.errors.notFound);
            }
            if (hall.programType !== "EDUCATION") {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.groupSettings.education.errors.invalidHallType);
            }
            const existingSettings = await this.educationGroupSettingsRepository.findByHallId(data.hallId);
            if (existingSettings) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.groupSettings.general.hallAlreadyHasSettings);
            }
            // Create education group settings
            const id = await this.educationGroupSettingsRepository.createEducationGroupSettings(data);
            return id;
        }
        catch (error) {
            console.log("error", error);
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.groupSettings.education.errors.createFailed);
        }
    }
    async updateEducationGroupSettings(id, data) {
        // Check if education group settings exists
        const educationGroupSettings = await this.educationGroupSettingsRepository.findById(id);
        if (!educationGroupSettings) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.education.errors.notFound);
        }
        // Validate hall if it's being updated
        if (data.hallId) {
            const hall = await this.hallRepository.findById(data.hallId);
            if (!hall) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.halls.errors.notFound);
            }
            // Validate hall type
            if (hall.programType !== "EDUCATION") {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.groupSettings.education.errors.invalidHallType);
            }
        }
        // Update education group settings
        await this.educationGroupSettingsRepository.updateEducationGroupSettings(id, data);
    }
    async getEducationGroupSettingsById(id) {
        const educationGroupSettings = await this.educationGroupSettingsRepository.findById(id);
        if (!educationGroupSettings) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.education.errors.notFound);
        }
        return group_settings_mapper_1.GroupSettingsMapper.toEducationDetailDto(educationGroupSettings);
    }
    async getAllEducationGroupSettings(params) {
        const [educationGroupSettings, total] = await this.educationGroupSettingsRepository.findAllWithRelations(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        const mappedItems = group_settings_mapper_1.GroupSettingsMapper.toEducationListItemDtoArray(educationGroupSettings);
        return (0, pagination_helper_1.createPaginatedResult)(mappedItems, total, page, limit);
    }
    // Entertainment Group Settings Methods
    async createEntertainmentGroupSettings(data) {
        // Validate hall exists
        const hall = await this.hallRepository.findById(data.hallId);
        if (!hall) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.halls.errors.notFound);
        }
        // Validate hall type
        if (hall.programType !== "ENTERTAINMENT") {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.groupSettings.entertainment.errors.invalidHallType);
        }
        const existingSettings = await this.entertainmentGroupSettingsRepository.findByHallId(data.hallId);
        if (existingSettings) {
            throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.groupSettings.general.hallAlreadyHasSettings);
        }
        // Create entertainment group settings
        const id = await this.entertainmentGroupSettingsRepository.createEntertainmentGroupSettings(data);
        return id;
    }
    async updateEntertainmentGroupSettings(id, data) {
        // Check if entertainment group settings exists
        const entertainmentGroupSettings = await this.entertainmentGroupSettingsRepository.findById(id);
        if (!entertainmentGroupSettings) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.entertainment.errors.notFound);
        }
        // Validate hall if it's being updated
        if (data.hallId) {
            const hall = await this.hallRepository.findById(data.hallId);
            if (!hall) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.halls.errors.notFound);
            }
            // Validate hall type
            if (hall.programType !== "ENTERTAINMENT") {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.groupSettings.entertainment.errors.invalidHallType);
            }
        }
        // Update entertainment group settings
        await this.entertainmentGroupSettingsRepository.updateEntertainmentGroupSettings(id, data);
    }
    async getEntertainmentGroupSettingsById(id) {
        const entertainmentGroupSettings = await this.entertainmentGroupSettingsRepository.findById(id);
        if (!entertainmentGroupSettings) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.groupSettings.entertainment.errors.notFound);
        }
        return group_settings_mapper_1.GroupSettingsMapper.toEntertainmentDetailDto(entertainmentGroupSettings);
    }
    async getAllEntertainmentGroupSettings(params) {
        const [entertainmentGroupSettings, total] = await this.entertainmentGroupSettingsRepository.findAllWithRelations(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        const mappedItems = group_settings_mapper_1.GroupSettingsMapper.toEntertainmentListItemDtoArray(entertainmentGroupSettings);
        return (0, pagination_helper_1.createPaginatedResult)(mappedItems, total, page, limit);
    }
};
exports.GroupSettingsService = GroupSettingsService;
exports.GroupSettingsService = GroupSettingsService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("EducationGroupSettingsRepository")),
    __param(1, (0, tsyringe_1.inject)("EntertainmentGroupSettingsRepository")),
    __param(2, (0, tsyringe_1.inject)("HallRepository")),
    __metadata("design:paramtypes", [education_group_settings_repository_1.EducationGroupSettingsRepository,
        entertainment_group_settings_repository_1.EntertainmentGroupSettingsRepository,
        hall_repository_1.HallRepository])
], GroupSettingsService);
//# sourceMappingURL=group-settings.service.js.map