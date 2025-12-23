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
exports.OrganizationRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let OrganizationRepository = class OrganizationRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("organization");
    }
    async createOrganization(data) {
        var _a, _b;
        try {
            const result = await this.prisma.organization.create({
                data: Object.assign(Object.assign({}, data), { isActive: true, commercialRegistration: (_a = data.commercialRegistration) !== null && _a !== void 0 ? _a : "", faxNumber: (_b = data.faxNumber) !== null && _b !== void 0 ? _b : "" }),
            });
            return result;
        }
        catch (error) {
            this.handleError("createOrganization", error);
        }
    }
    async updateOrganization(id, data) {
        try {
            const result = await this.prisma.organization.update({
                where: { id },
                data,
            });
            return result;
        }
        catch (error) {
            this.handleError("updateOrganization", error);
        }
    }
    async getAllOrganizations() {
        try {
            return await this.prisma.organization.findMany({
                select: {
                    id: true,
                    legalName: true,
                    civilId: true,
                    owner: true,
                    phoneNumber: true,
                },
            });
        }
        catch (error) {
            this.handleError("getAllOrganizations", error);
        }
    }
};
exports.OrganizationRepository = OrganizationRepository;
exports.OrganizationRepository = OrganizationRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], OrganizationRepository);
//# sourceMappingURL=organization.repository.js.map