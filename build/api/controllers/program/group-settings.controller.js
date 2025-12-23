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
exports.GroupSettingsController = void 0;
const tsyringe_1 = require("tsyringe");
const BaseController_1 = require("@/api/controllers/BaseController");
const messages_1 = require("@/utils/i18n/messages");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
let GroupSettingsController = class GroupSettingsController extends BaseController_1.BaseController {
    constructor(groupSettingsService) {
        super();
        this.groupSettingsService = groupSettingsService;
        // Education Group Settings Endpoints
        this.createEducationGroupSettings = async (req, res) => {
            try {
                const id = await this.groupSettingsService.createEducationGroupSettings(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, { id }, messages_1.messages.groupSettings.education.created, 201);
            }
            catch (error) {
                // Use the ErrorInterceptor directly instead of this.handleError
                error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.groupSettings.education.errors.createFailed, 500, undefined, error);
            }
        };
        this.updateEducationGroupSettings = async (req, res) => {
            await this.handleUpdate(req, res, this.groupSettingsService.updateEducationGroupSettings.bind(this.groupSettingsService), messages_1.messages.groupSettings.education.updated, messages_1.messages.groupSettings.education.errors.updateFailed);
        };
        this.getEducationGroupSettingsById = async (req, res) => {
            await this.handleGetById(req, res, this.groupSettingsService.getEducationGroupSettingsById.bind(this.groupSettingsService), messages_1.messages.groupSettings.education.retrieved, messages_1.messages.groupSettings.education.errors.retrieveFailed);
        };
        this.getAllEducationGroupSettings = async (req, res) => {
            await this.handleGetAll(req, res, this.groupSettingsService.getAllEducationGroupSettings.bind(this.groupSettingsService), ["hall.name"], messages_1.messages.groupSettings.education.retrieved, messages_1.messages.groupSettings.education.errors.retrieveFailed);
        };
        // Entertainment Group Settings Endpoints
        this.createEntertainmentGroupSettings = async (req, res) => {
            try {
                const id = await this.groupSettingsService.createEntertainmentGroupSettings(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, { id }, messages_1.messages.groupSettings.entertainment.created, 201);
            }
            catch (error) {
                // Use the ErrorInterceptor directly instead of this.handleError
                error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.groupSettings.entertainment.errors.createFailed, 500, undefined, error);
            }
        };
        this.updateEntertainmentGroupSettings = async (req, res) => {
            await this.handleUpdate(req, res, this.groupSettingsService.updateEntertainmentGroupSettings.bind(this.groupSettingsService), messages_1.messages.groupSettings.entertainment.updated, messages_1.messages.groupSettings.entertainment.errors.updateFailed);
        };
        this.getEntertainmentGroupSettingsById = async (req, res) => {
            await this.handleGetById(req, res, this.groupSettingsService.getEntertainmentGroupSettingsById.bind(this.groupSettingsService), messages_1.messages.groupSettings.entertainment.retrieved, messages_1.messages.groupSettings.entertainment.errors.retrieveFailed);
        };
        this.getAllEntertainmentGroupSettings = async (req, res) => {
            await this.handleGetAll(req, res, this.groupSettingsService.getAllEntertainmentGroupSettings.bind(this.groupSettingsService), ["hall.name"], messages_1.messages.groupSettings.entertainment.retrieved, messages_1.messages.groupSettings.entertainment.errors.retrieveFailed);
        };
    }
};
exports.GroupSettingsController = GroupSettingsController;
exports.GroupSettingsController = GroupSettingsController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IGroupSettingsService")),
    __metadata("design:paramtypes", [Object])
], GroupSettingsController);
//# sourceMappingURL=group-settings.controller.js.map