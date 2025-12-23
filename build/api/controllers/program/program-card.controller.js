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
exports.ProgramCardController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProgramCardController = class ProgramCardController {
    constructor(programCardService) {
        this.programCardService = programCardService;
        this.createProgramCard = async (req, res) => {
            try {
                const id = await this.programCardService.createProgramCard(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, { id }, messages_1.messages.programCards.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programCards.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateProgramCard = async (req, res) => {
            try {
                await this.programCardService.updateProgramCard(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.programCards.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programCards.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteProgramCard = async (req, res) => {
            try {
                await this.programCardService.deleteProgramCard(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.programCards.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programCards.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getProgramCardById = async (req, res) => {
            try {
                const programCard = await this.programCardService.getProgramCardById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, programCard, messages_1.messages.programCards.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programCards.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllProgramCards = async (req, res) => {
            try {
                const programCards = await this.programCardService.getAllProgramCards(req.query);
                success_interceptor_1.SuccessInterceptor.send(res, programCards, messages_1.messages.programCards.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programCards.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ProgramCardController = ProgramCardController;
exports.ProgramCardController = ProgramCardController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IProgramCardService")),
    __metadata("design:paramtypes", [Object])
], ProgramCardController);
//# sourceMappingURL=program-card.controller.js.map