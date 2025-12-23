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
exports.HallController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let HallController = class HallController {
    constructor(hallService) {
        this.hallService = hallService;
        this.createHall = async (req, res) => {
            try {
                const hall = await this.hallService.createHall(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, hall, messages_1.messages.hall.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.hall.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateHall = async (req, res) => {
            try {
                const hall = await this.hallService.updateHall(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, hall, messages_1.messages.hall.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.hall.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteHall = async (req, res) => {
            try {
                await this.hallService.deleteHall(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.hall.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.hall.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getHalls = async (req, res) => {
            try {
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const result = await this.hallService.getHalls(page, limit);
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.hall.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.hall.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getHallById = async (req, res) => {
            try {
                const hall = await this.hallService.getHallById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, hall, messages_1.messages.hall.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.hall.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getHallsByProgramType = async (req, res) => {
            try {
                const programType = req.query.type;
                const branchId = req.query.branchId;
                const gender = req.query.gender;
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const result = await this.hallService.getHallsByProgramType(programType, page, limit, { branchId, gender });
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                }, messages_1.messages.hall.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.hall.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.HallController = HallController;
exports.HallController = HallController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IHallService")),
    __metadata("design:paramtypes", [Object])
], HallController);
//# sourceMappingURL=hall.controller.js.map