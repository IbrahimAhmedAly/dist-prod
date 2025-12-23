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
exports.ContactController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ContactController = class ContactController {
    constructor(contactService) {
        this.contactService = contactService;
        this.getContact = async (_req, res) => {
            try {
                const contact = await this.contactService.getContact();
                success_interceptor_1.SuccessInterceptor.send(res, contact, messages_1.messages.contact.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.contact.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.saveOrUpdate = async (req, res) => {
            try {
                const contact = await this.contactService.saveOrUpdate(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, contact, messages_1.messages.contact.savedOrUpdated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.contact.errors.saveOrUpdateFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ContactController = ContactController;
exports.ContactController = ContactController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IContactService")),
    __metadata("design:paramtypes", [Object])
], ContactController);
//# sourceMappingURL=contact.controller.js.map