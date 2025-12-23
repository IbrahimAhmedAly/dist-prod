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
exports.PrivacyPolicyService = void 0;
const tsyringe_1 = require("tsyringe");
const privacy_policy_repository_1 = require("@/infrastructure/database/repositories/cms/privacy-policy.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
let PrivacyPolicyService = class PrivacyPolicyService {
    constructor(privacyPolicyRepository) {
        this.privacyPolicyRepository = privacyPolicyRepository;
    }
    /**
     * Get privacy policy with all translations
     */
    async getPrivacyPolicy() {
        try {
            const privacyPolicy = await this.privacyPolicyRepository.getFirst();
            if (!privacyPolicy) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.privacyPolicy.errors.notFound);
            }
            return privacyPolicy;
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.privacyPolicy.errors.retrieveFailed);
        }
    }
    /**
     * Save or update privacy policy with optional translations
     */
    async saveOrUpdate(data) {
        try {
            // Validate no English translations in the translations array
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            await this.privacyPolicyRepository.saveOrUpdate(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.privacyPolicy.errors.saveOrUpdateFailed);
        }
    }
    /**
     * Standardized error handling for service methods
     */
    handleServiceError(error, defaultMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        throw ApplicationError_1.ApplicationError.Internal(defaultMessage);
    }
};
exports.PrivacyPolicyService = PrivacyPolicyService;
exports.PrivacyPolicyService = PrivacyPolicyService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("PrivacyPolicyRepository")),
    __metadata("design:paramtypes", [privacy_policy_repository_1.PrivacyPolicyRepository])
], PrivacyPolicyService);
//# sourceMappingURL=privacy-policy.service.js.map