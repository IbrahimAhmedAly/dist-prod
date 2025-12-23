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
exports.PositionRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let PositionRepository = class PositionRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("position");
    }
    async createMany(positions) {
        try {
            await this.prisma.position.createMany({
                data: positions,
            });
            return this.prisma.position.findMany({
                where: {
                    name: {
                        in: positions.map((p) => p.name),
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
        }
        catch (error) {
            this.handleError("createMany", error);
        }
    }
    async getPositions(page, limit) {
        try {
            return this.findAll({
                page,
                limit,
                orderBy: { createdAt: "desc" },
            });
        }
        catch (error) {
            this.handleError("getPositions", error);
        }
    }
};
exports.PositionRepository = PositionRepository;
exports.PositionRepository = PositionRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], PositionRepository);
//# sourceMappingURL=position.repository.js.map