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
exports.AboutService = void 0;
const tsyringe_1 = require("tsyringe");
const about_repository_1 = require("@/infrastructure/database/repositories/cms/about.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
let AboutService = class AboutService {
    constructor(aboutRepository) {
        this.aboutRepository = aboutRepository;
    }
    /**
     * Get about information in the specified language
     */
    async getAbout(languageCode) {
        try {
            const about = await this.aboutRepository.getFirst();
            if (!about) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.about.errors.notFound, 404);
            }
            return about;
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                throw error;
            }
            throw new ApplicationError_1.ApplicationError(messages_1.messages.about.errors.retrieveFailed, 500);
        }
    }
    async saveOrUpdate(data) {
        try {
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            const result = await this.aboutRepository.saveOrUpdate(data);
            return result;
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.about.errors.saveOrUpdateFailed);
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
exports.AboutService = AboutService;
exports.AboutService = AboutService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("AboutRepository")),
    __metadata("design:paramtypes", [about_repository_1.AboutRepository])
], AboutService);
//# sourceMappingURL=about.service.js.map