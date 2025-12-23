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
exports.SupervisorTypeController = void 0;
const tsyringe_1 = require("tsyringe");
const BaseController_1 = require("@/api/controllers/BaseController");
const messages_1 = require("@/utils/i18n/messages");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
let SupervisorTypeController = class SupervisorTypeController extends BaseController_1.BaseController {
    constructor(supervisorTypeService) {
        super();
        this.supervisorTypeService = supervisorTypeService;
        this.createSupervisorType = async (req, res) => {
            try {
                const id = await this.supervisorTypeService.createSupervisorType(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, { id }, messages_1.messages.supervisorType.created, 201);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.supervisorType.errors.createFailed, 500, undefined, error);
            }
        };
        this.updateSupervisorType = async (req, res) => {
            await this.handleUpdate(req, res, this.supervisorTypeService.updateSupervisorType.bind(this.supervisorTypeService), messages_1.messages.supervisorType.updated, messages_1.messages.supervisorType.errors.updateFailed);
        };
        this.getSupervisorTypeById = async (req, res) => {
            try {
                const lang = res.locals.lang || req.headers["accept-language"] || "en";
                const data = await this.supervisorTypeService.getSupervisorTypeById(req.params.id, lang);
                success_interceptor_1.SuccessInterceptor.send(res, data, messages_1.messages.supervisorType.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.supervisorType.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getAllSupervisorTypes = async (req, res) => {
            await this.handleGetAll(req, res, this.supervisorTypeService.getAllSupervisorTypes.bind(this.supervisorTypeService), ["name"], messages_1.messages.supervisorType.retrieved, messages_1.messages.supervisorType.errors.retrieveFailed);
        };
    }
};
exports.SupervisorTypeController = SupervisorTypeController;
exports.SupervisorTypeController = SupervisorTypeController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ISupervisorTypeService")),
    __metadata("design:paramtypes", [Object])
], SupervisorTypeController);
//# sourceMappingURL=supervisor-type.controller.js.map