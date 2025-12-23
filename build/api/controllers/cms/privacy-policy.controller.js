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
exports.PrivacyPolicyController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let PrivacyPolicyController = class PrivacyPolicyController {
    constructor(privacyPolicyService) {
        this.privacyPolicyService = privacyPolicyService;
        this.getPrivacyPolicy = async (_req, res) => {
            try {
                // Get complete privacy policy with all translations
                const privacyPolicy = await this.privacyPolicyService.getPrivacyPolicy();
                success_interceptor_1.SuccessInterceptor.send(res, privacyPolicy, messages_1.messages.privacyPolicy.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.privacyPolicy.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.saveOrUpdate = async (req, res) => {
            try {
                await this.privacyPolicyService.saveOrUpdate(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.privacyPolicy.savedOrUpdated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.privacyPolicy.errors.saveOrUpdateFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.PrivacyPolicyController = PrivacyPolicyController;
exports.PrivacyPolicyController = PrivacyPolicyController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IPrivacyPolicyService")),
    __metadata("design:paramtypes", [Object])
], PrivacyPolicyController);
//# sourceMappingURL=privacy-policy.controller.js.map