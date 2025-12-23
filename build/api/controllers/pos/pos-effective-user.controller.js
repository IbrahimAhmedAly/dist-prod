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
exports.POSEffectiveUserController = void 0;
const tsyringe_1 = require("tsyringe");
const BaseController_1 = require("@/api/controllers/BaseController");
const messages_1 = require("@/utils/i18n/messages");
let POSEffectiveUserController = class POSEffectiveUserController extends BaseController_1.BaseController {
    constructor(posEffectiveUserService) {
        super();
        this.posEffectiveUserService = posEffectiveUserService;
        this.createEffectiveUser = async (req, res) => {
            await this.handleCreate(req, res, this.posEffectiveUserService.createEffectiveUser.bind(this.posEffectiveUserService), messages_1.messages.posEffectiveUser.created, messages_1.messages.posEffectiveUser.errors.createFailed);
        };
        this.updateEffectiveUser = async (req, res) => {
            await this.handleUpdate(req, res, this.posEffectiveUserService.updateEffectiveUser.bind(this.posEffectiveUserService), messages_1.messages.posEffectiveUser.updated, messages_1.messages.posEffectiveUser.errors.updateFailed);
        };
        this.deleteEffectiveUser = async (req, res) => {
            await this.handleDelete(req, res, this.posEffectiveUserService.deleteEffectiveUser.bind(this.posEffectiveUserService), messages_1.messages.posEffectiveUser.deleted, messages_1.messages.posEffectiveUser.errors.deleteFailed);
        };
        this.getEffectiveUserById = async (req, res) => {
            await this.handleGetById(req, res, this.posEffectiveUserService.getEffectiveUserById.bind(this.posEffectiveUserService), messages_1.messages.posEffectiveUser.retrieved, messages_1.messages.posEffectiveUser.errors.retrieveFailed);
        };
        this.getAllEffectiveUsers = async (req, res) => {
            await this.handleGetAll(req, res, this.posEffectiveUserService.getAllEffectiveUsers.bind(this.posEffectiveUserService), ["email", "phoneNumber", "username"], messages_1.messages.posEffectiveUser.retrieved, messages_1.messages.posEffectiveUser.errors.retrieveFailed);
        };
    }
};
exports.POSEffectiveUserController = POSEffectiveUserController;
exports.POSEffectiveUserController = POSEffectiveUserController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IPOSEffectiveUserService")),
    __metadata("design:paramtypes", [Object])
], POSEffectiveUserController);
//# sourceMappingURL=pos-effective-user.controller.js.map