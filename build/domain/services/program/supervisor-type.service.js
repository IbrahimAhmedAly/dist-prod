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
exports.SupervisorTypeService = void 0;
const tsyringe_1 = require("tsyringe");
const supervisor_type_repository_1 = require("@/infrastructure/database/repositories/program/supervisor-type.repository");
const supervisor_type_mapper_1 = require("@/domain/mappers/program/supervisor-type.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const pagination_helper_1 = require("@/utils/helpers/pagination.helper");
let SupervisorTypeService = class SupervisorTypeService {
    constructor(supervisorTypeRepository) {
        this.supervisorTypeRepository = supervisorTypeRepository;
    }
    async createSupervisorType(data) {
        // Create supervisor type
        const id = await this.supervisorTypeRepository.createSupervisorType(data);
        return id;
    }
    async updateSupervisorType(id, data) {
        // Check if supervisor type exists
        const supervisorType = await this.supervisorTypeRepository.findById(id);
        if (!supervisorType) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisorType.errors.notFound);
        }
        // Update supervisor type
        await this.supervisorTypeRepository.updateSupervisorType(id, data);
    }
    async getSupervisorTypeById(id, lang) {
        const supervisorType = await this.supervisorTypeRepository.findById(id);
        if (!supervisorType) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.supervisorType.errors.notFound);
        }
        return supervisor_type_mapper_1.SupervisorTypeMapper.toDetailDto(supervisorType, lang);
    }
    async getAllSupervisorTypes(params) {
        const [supervisorTypes, total] = await this.supervisorTypeRepository.findAllWithRelations(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        const lang = params.lang || "en";
        const mappedItems = supervisor_type_mapper_1.SupervisorTypeMapper.toListItemDtoArray(supervisorTypes, lang);
        return (0, pagination_helper_1.createPaginatedResult)(mappedItems, total, page, limit);
    }
};
exports.SupervisorTypeService = SupervisorTypeService;
exports.SupervisorTypeService = SupervisorTypeService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("SupervisorTypeRepository")),
    __metadata("design:paramtypes", [supervisor_type_repository_1.SupervisorTypeRepository])
], SupervisorTypeService);
//# sourceMappingURL=supervisor-type.service.js.map