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
exports.SupervisorController = void 0;
const tsyringe_1 = require("tsyringe");
const BaseController_1 = require("@/api/controllers/BaseController");
const messages_1 = require("@/utils/i18n/messages");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
let SupervisorController = class SupervisorController extends BaseController_1.BaseController {
    constructor(supervisorService) {
        super();
        this.supervisorService = supervisorService;
        this.createSupervisor = async (req, res) => {
            try {
                const id = await this.supervisorService.createSupervisor(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, { id }, messages_1.messages.supervisor.created, 201);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.supervisor.errors.createFailed, 500, undefined, error);
            }
        };
        this.updateSupervisor = async (req, res) => {
            await this.handleUpdate(req, res, this.supervisorService.updateSupervisor.bind(this.supervisorService), messages_1.messages.supervisor.updated, messages_1.messages.supervisor.errors.updateFailed);
        };
        this.getSupervisorById = async (req, res) => {
            await this.handleGetById(req, res, this.supervisorService.getSupervisorById.bind(this.supervisorService), messages_1.messages.supervisor.retrieved, messages_1.messages.supervisor.errors.retrieveFailed);
        };
        this.getAllSupervisors = async (req, res) => {
            await this.handleGetAll(req, res, this.supervisorService.getAllSupervisors.bind(this.supervisorService), ["employee.name", "supervisorType.name"], messages_1.messages.supervisor.retrieved, messages_1.messages.supervisor.errors.retrieveFailed);
        };
    }
};
exports.SupervisorController = SupervisorController;
exports.SupervisorController = SupervisorController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ISupervisorService")),
    __metadata("design:paramtypes", [Object])
], SupervisorController);
//# sourceMappingURL=supervisor.controller.js.map