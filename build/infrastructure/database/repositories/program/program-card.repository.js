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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgramCardRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let ProgramCardRepository = class ProgramCardRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("programCard");
    }
    async create(data) {
        try {
            return await this.model.create({
                data,
            });
        }
        catch (error) {
            this.handleError("create", error);
        }
    }
    async update(id, data) {
        try {
            return await this.model.update({
                where: { id },
                data,
            });
        }
        catch (error) {
            this.handleError("update", error);
        }
    }
    // Keep the base delete method signature but handle void return
    async delete(id) {
        try {
            return await this.model.delete({
                where: { id },
            });
        }
        catch (error) {
            this.handleError("delete", error);
        }
    }
    async findById(id) {
        try {
            return await this.model.findUnique({
                where: { id },
            });
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    // Create a custom method that returns simple array (no pagination)
    async findAllWithFilters(params) {
        try {
            // Build where conditions
            const where = {};
            if (params === null || params === void 0 ? void 0 : params.search) {
                where.OR = [
                    { title: { contains: params.search, mode: "insensitive" } },
                    { description: { contains: params.search, mode: "insensitive" } },
                ];
            }
            if (params === null || params === void 0 ? void 0 : params.type) {
                where.type = params.type;
            }
            // Execute query
            return await this.model.findMany({
                where,
                orderBy: { createdAt: "desc" },
            });
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
        }
    }
};
exports.ProgramCardRepository = ProgramCardRepository;
exports.ProgramCardRepository = ProgramCardRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ProgramCardRepository);
//# sourceMappingURL=program-card.repository.js.map