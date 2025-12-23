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
exports.OrganizationController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let OrganizationController = class OrganizationController {
    constructor(organizationService) {
        this.organizationService = organizationService;
        this.createOrganization = async (req, res) => {
            try {
                const organization = await this.organizationService.createOrganization(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, organization, "Organization created successfully", 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to create organization", 500, undefined, error);
                }
            }
        };
        this.updateOrganization = async (req, res) => {
            try {
                const organization = await this.organizationService.updateOrganization(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, organization, "Organization updated successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to update organization", 500, undefined, error);
                }
            }
        };
        this.deleteOrganization = async (req, res) => {
            try {
                await this.organizationService.deleteOrganization(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, "Organization deleted successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to delete organization", 500, undefined, error);
                }
            }
        };
        this.getOrganizations = async (req, res) => {
            try {
                const organizations = await this.organizationService.getAllOrganizations();
                success_interceptor_1.SuccessInterceptor.send(res, organizations, "Organizations retrieved successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve organizations", 500, undefined, error);
                }
            }
        };
        this.getOrganization = async (req, res) => {
            try {
                const organization = await this.organizationService.getOrganization(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, organization, "Organization retrieved successfully");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve organization", 500, undefined, error);
                }
            }
        };
    }
};
exports.OrganizationController = OrganizationController;
exports.OrganizationController = OrganizationController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IOrganizationService")),
    __metadata("design:paramtypes", [Object])
], OrganizationController);
//# sourceMappingURL=organization.controller.js.map