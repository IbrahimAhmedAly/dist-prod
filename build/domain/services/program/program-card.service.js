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
exports.ProgramCardService = void 0;
const tsyringe_1 = require("tsyringe");
const program_card_repository_1 = require("@/infrastructure/database/repositories/program/program-card.repository");
const program_card_mapper_1 = require("@/domain/mappers/program/program-card.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProgramCardService = class ProgramCardService {
    constructor(programCardRepository) {
        this.programCardRepository = programCardRepository;
    }
    async createProgramCard(data) {
        const programCard = await this.programCardRepository.create(data);
        return programCard.id;
    }
    async updateProgramCard(id, data) {
        const programCard = await this.programCardRepository.findById(id);
        if (!programCard) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.programCards.errors.notFound);
        }
        await this.programCardRepository.update(id, data);
    }
    async deleteProgramCard(id) {
        const programCard = await this.programCardRepository.findById(id);
        if (!programCard) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.programCards.errors.notFound);
        }
        await this.programCardRepository.delete(id);
    }
    async getProgramCardById(id) {
        const programCard = await this.programCardRepository.findById(id);
        if (!programCard) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.programCards.errors.notFound);
        }
        return program_card_mapper_1.ProgramCardMapper.toDetailDto(programCard);
    }
    async getAllProgramCards(filters) {
        const items = await this.programCardRepository.findAllWithFilters({
            search: filters === null || filters === void 0 ? void 0 : filters.search,
            type: filters === null || filters === void 0 ? void 0 : filters.type,
        });
        return program_card_mapper_1.ProgramCardMapper.toListItemDtoArray(items);
    }
};
exports.ProgramCardService = ProgramCardService;
exports.ProgramCardService = ProgramCardService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ProgramCardRepository")),
    __metadata("design:paramtypes", [program_card_repository_1.ProgramCardRepository])
], ProgramCardService);
//# sourceMappingURL=program-card.service.js.map