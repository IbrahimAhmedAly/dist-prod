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
exports.ContractTypeRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const contract_type_mapper_1 = require("@/domain/mappers/contract-type.mapper");
let ContractTypeRepository = class ContractTypeRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("contractType");
    }
    async createContractType(data) {
        try {
            return await this.model.create({
                data,
            });
        }
        catch (error) {
            this.handleError("createContractType", error);
        }
    }
    async updateContractType(id, data) {
        try {
            return await this.model.update({
                where: { id },
                data,
            });
        }
        catch (error) {
            this.handleError("updateContractType", error);
        }
    }
    async getAllContractTypes() {
        try {
            const contractTypes = await this.model.findMany({
                orderBy: {
                    createdAt: "desc",
                },
            });
            return contract_type_mapper_1.ContractTypeMapper.toDtoList(contractTypes);
        }
        catch (error) {
            this.handleError("getAllContractTypes", error);
        }
    }
};
exports.ContractTypeRepository = ContractTypeRepository;
exports.ContractTypeRepository = ContractTypeRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ContractTypeRepository);
//# sourceMappingURL=contract-type.repository.js.map