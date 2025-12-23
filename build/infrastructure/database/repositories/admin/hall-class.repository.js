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
exports.HallClassRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let HallClassRepository = class HallClassRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("hallClass");
    }
    async findById(id) {
        try {
            const hallClass = await this.model.findUnique({
                where: { id },
                include: {
                    hall: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            return hallClass;
        }
        catch (error) {
            this.handleError("findById", error);
            return null;
        }
    }
    async findMany(where) {
        try {
            const hallClasses = await this.model.findMany({
                where: where,
                include: {
                    hall: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            return hallClasses;
        }
        catch (error) {
            this.handleError("findMany", error);
            return [];
        }
    }
    async findByHallId(hallId) {
        try {
            const hallClasses = await this.model.findMany({
                where: { hallId },
                orderBy: { classNumber: "asc" },
            });
            return hallClasses;
        }
        catch (error) {
            this.handleError("findByHallId", error);
            return [];
        }
    }
};
exports.HallClassRepository = HallClassRepository;
exports.HallClassRepository = HallClassRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], HallClassRepository);
//# sourceMappingURL=hall-class.repository.js.map