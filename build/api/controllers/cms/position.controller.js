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
exports.PositionController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let PositionController = class PositionController {
    constructor(positionService) {
        this.positionService = positionService;
        this.createPosition = async (req, res) => {
            try {
                const { name } = req.body;
                if (Array.isArray(name)) {
                    const positions = name.map((n) => ({ name: n }));
                    const result = await this.positionService.createPositions({
                        positions,
                    });
                    success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.position.created, 201);
                    return;
                }
                const position = await this.positionService.createPosition({ name });
                success_interceptor_1.SuccessInterceptor.send(res, position, messages_1.messages.position.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.position.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.createPositions = async (req, res) => {
            try {
                const positions = await this.positionService.createPositions(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, positions, messages_1.messages.position.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.position.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updatePosition = async (req, res) => {
            try {
                const position = await this.positionService.updatePosition(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, position, messages_1.messages.position.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.position.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deletePosition = async (req, res) => {
            try {
                await this.positionService.deletePosition(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.position.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.position.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getPositions = async (req, res) => {
            try {
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const result = await this.positionService.getPositions(page, limit);
                const paginationParams = {
                    page: result.page,
                    limit: result.limit,
                    totalItems: result.total,
                    totalPages: result.totalPages,
                };
                pagination_interceptor_1.PaginationInterceptor.send(res, result.items, paginationParams, messages_1.messages.position.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.position.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getPositionById = async (req, res) => {
            try {
                const position = await this.positionService.getPositionById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, position, messages_1.messages.position.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.position.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.PositionController = PositionController;
exports.PositionController = PositionController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IPositionService")),
    __metadata("design:paramtypes", [Object])
], PositionController);
//# sourceMappingURL=position.controller.js.map