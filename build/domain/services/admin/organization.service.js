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
exports.OrganizationService = void 0;
const tsyringe_1 = require("tsyringe");
const organization_repository_1 = require("@/infrastructure/database/repositories/admin/organization.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let OrganizationService = class OrganizationService {
    constructor(organizationRepository) {
        this.organizationRepository = organizationRepository;
    }
    async createOrganization(data) {
        const exists = await this.organizationRepository.exists({
            civilId: data.civilId,
        });
        if (exists) {
            throw ApplicationError_1.ApplicationError.BadRequest("Organization with this Civil ID already exists");
        }
        return this.organizationRepository.createOrganization(data);
    }
    async updateOrganization(id, data) {
        const organization = await this.organizationRepository.findById(id);
        if (!organization) {
            throw ApplicationError_1.ApplicationError.NotFound("Organization not found");
        }
        if (data.civilId) {
            const existingOrg = await this.organizationRepository.findOne({
                civilId: data.civilId,
            });
            if (existingOrg && existingOrg.id !== id) {
                throw ApplicationError_1.ApplicationError.BadRequest("Organization with this Civil ID already exists");
            }
        }
        return this.organizationRepository.updateOrganization(id, data);
    }
    async deleteOrganization(id) {
        const organization = await this.organizationRepository.findById(id);
        if (!organization) {
            throw ApplicationError_1.ApplicationError.NotFound("Organization not found");
        }
        await this.organizationRepository.delete(id);
    }
    async getAllOrganizations() {
        return this.organizationRepository.getAllOrganizations();
    }
    async getOrganization(id) {
        const organization = await this.organizationRepository.findById(id);
        if (!organization) {
            throw ApplicationError_1.ApplicationError.NotFound("Organization not found");
        }
        return organization;
    }
};
exports.OrganizationService = OrganizationService;
exports.OrganizationService = OrganizationService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("OrganizationRepository")),
    __metadata("design:paramtypes", [organization_repository_1.OrganizationRepository])
], OrganizationService);
//# sourceMappingURL=organization.service.js.map