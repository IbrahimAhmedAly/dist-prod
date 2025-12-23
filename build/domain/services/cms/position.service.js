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
exports.PositionService = void 0;
const tsyringe_1 = require("tsyringe");
const position_repository_1 = require("@/infrastructure/database/repositories/cms/position.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let PositionService = class PositionService {
    constructor(positionRepository) {
        this.positionRepository = positionRepository;
    }
    async createPosition(data) {
        return this.positionRepository.create(data);
    }
    async createPositions(data) {
        return this.positionRepository.createMany(data.positions);
    }
    async updatePosition(id, data) {
        const position = await this.positionRepository.findById(id);
        if (!position) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.position.errors.notFound);
        }
        return this.positionRepository.update(id, data);
    }
    async deletePosition(id) {
        const position = await this.positionRepository.findById(id);
        if (!position) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.position.errors.notFound);
        }
        await this.positionRepository.delete(id);
    }
    async getPositions(page, limit) {
        return this.positionRepository.getPositions(page, limit);
    }
    async getPositionById(id) {
        const position = await this.positionRepository.findById(id);
        if (!position) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.position.errors.notFound);
        }
        return position;
    }
};
exports.PositionService = PositionService;
exports.PositionService = PositionService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("PositionRepository")),
    __metadata("design:paramtypes", [position_repository_1.PositionRepository])
], PositionService);
//# sourceMappingURL=position.service.js.map