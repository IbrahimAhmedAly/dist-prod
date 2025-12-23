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
exports.ProgramController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProgramController = class ProgramController {
    constructor(programService) {
        this.programService = programService;
        this.createProgram = async (req, res) => {
            try {
                await this.programService.createProgram(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.programs.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programs.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateProgram = async (req, res) => {
            try {
                await this.programService.updateProgram(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.programs.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programs.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteProgram = async (req, res) => {
            try {
                await this.programService.deleteProgram(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.programs.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programs.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getProgramById = async (req, res) => {
            try {
                const program = await this.programService.getProgramById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, program, messages_1.messages.programs.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programs.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllPrograms = async (req, res) => {
            try {
                const programs = await this.programService.getAllPrograms(req.query);
                success_interceptor_1.SuccessInterceptor.send(res, programs, messages_1.messages.programs.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programs.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getProgramSubjects = async (req, res) => {
            try {
                const lang = res.locals.lang || "en";
                console.log("lang", lang);
                const programSubjects = await this.programService.getProgramSubjects(Object.assign(Object.assign({}, req.query), { lang }));
                success_interceptor_1.SuccessInterceptor.send(res, programSubjects, messages_1.messages.programs.subjectsRetrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.programs.errors.retrieveSubjectsFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ProgramController = ProgramController;
exports.ProgramController = ProgramController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IProgramService")),
    __metadata("design:paramtypes", [Object])
], ProgramController);
//# sourceMappingURL=program.controller.js.map