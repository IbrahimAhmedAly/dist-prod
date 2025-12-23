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
exports.ZoneToZoneGroupController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ZoneToZoneGroupController = class ZoneToZoneGroupController {
    constructor(zoneToZoneGroupService) {
        this.zoneToZoneGroupService = zoneToZoneGroupService;
        this.createZoneToZoneGroup = async (req, res) => {
            try {
                await this.zoneToZoneGroupService.createZoneToZoneGroup(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.zoneToZoneGroups.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.zoneToZoneGroups.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateZoneToZoneGroup = async (req, res) => {
            try {
                await this.zoneToZoneGroupService.updateZoneToZoneGroup(req.params.zoneGroupId, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.zoneToZoneGroups.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.zoneToZoneGroups.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteZoneToZoneGroup = async (req, res) => {
            try {
                await this.zoneToZoneGroupService.deleteZoneToZoneGroup(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.zoneToZoneGroups.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.zoneToZoneGroups.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getZoneToZoneGroups = async (req, res) => {
            try {
                // Extract pagination parameters
                const { page = 1, limit = 10, search = "", orderBy, isActive, } = req.query;
                // Prepare params for repository
                const params = {
                    page: Number(page),
                    limit: Number(limit),
                    search: search,
                    searchFields: ["name"],
                    orderBy: orderBy ? JSON.parse(orderBy) : undefined,
                    filters: isActive !== undefined ? { isActive: isActive === "true" } : {},
                };
                const result = await this.zoneToZoneGroupService.getAllZoneToZoneGroupsGrouped(params);
                // Use pagination interceptor to format the response
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.zoneToZoneGroups.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.zoneToZoneGroups.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ZoneToZoneGroupController = ZoneToZoneGroupController;
exports.ZoneToZoneGroupController = ZoneToZoneGroupController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IZoneToZoneGroupService")),
    __metadata("design:paramtypes", [Object])
], ZoneToZoneGroupController);
//# sourceMappingURL=zone-to-zone-group.controller.js.map