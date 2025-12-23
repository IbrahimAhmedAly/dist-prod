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
exports.ModuleRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("./BaseRepository");
let ModuleRepository = class ModuleRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("module");
    }
    async getAllModules() {
        try {
            return await this.model.findMany({
                where: {
                    parentId: null,
                    isActive: true,
                },
                include: {
                    children: {
                        where: {
                            isActive: true,
                        },
                    },
                },
                orderBy: {
                    name: "asc",
                },
            });
        }
        catch (error) {
            this.handleError("getAllModules", error);
        }
    }
};
exports.ModuleRepository = ModuleRepository;
exports.ModuleRepository = ModuleRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ModuleRepository);
//# sourceMappingURL=module.repository.js.map