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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrivacyPolicyRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let PrivacyPolicyRepository = class PrivacyPolicyRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("privacyPolicy");
    }
    /**
     * Get the first privacy policy record with all translations
     */
    async getFirst() {
        try {
            return await this.model.findFirst({
                include: {
                    translations: {
                        select: {
                            id: true,
                            privacyPolicyId: true,
                            languageId: true,
                            title: true,
                            description: true,
                        },
                    },
                },
            });
        }
        catch (error) {
            this.handleError("getFirst", error);
        }
    }
    /**
     * Get localized privacy policy based on language code (kept for backward compatibility)
     */
    async getLocalized(languageCode = "en") {
        try {
            if (languageCode === "en") {
                const privacyPolicy = await this.model.findFirst();
                return privacyPolicy;
            }
            const privacyPolicy = await this.model.findFirst({
                include: {
                    translations: {
                        select: {
                            id: true,
                            privacyPolicyId: true,
                            languageId: true,
                            title: true,
                            description: true,
                        },
                        where: {
                            language: {
                                code: languageCode,
                            },
                        },
                    },
                },
            });
            if (!privacyPolicy)
                return null;
            const translation = privacyPolicy.translations[0];
            return this.mapToLocalizedPrivacyPolicy(privacyPolicy, translation);
        }
        catch (error) {
            this.handleError("getLocalized", error);
        }
    }
    /**
     * Save or update privacy policy with translations
     */
    async saveOrUpdate(data) {
        try {
            const existing = await this.getFirst();
            return await this.prisma.$transaction(async (prisma) => {
                const privacyPolicyData = this.preparePrivacyPolicyData(data);
                // Create or update the main privacy policy record
                let privacyPolicyRecord;
                if (existing) {
                    privacyPolicyRecord = await prisma.privacyPolicy.update({
                        where: { id: existing.id },
                        data: Object.assign(Object.assign({}, privacyPolicyData), { updatedAt: new Date() }),
                    });
                }
                else {
                    privacyPolicyRecord = await prisma.privacyPolicy.create({
                        data: Object.assign({}, privacyPolicyData),
                    });
                }
                // Handle translations if provided
                if (data.translations && data.translations.length > 0) {
                    await this.handleTranslations(prisma, privacyPolicyRecord.id, data.translations);
                }
                return privacyPolicyRecord;
            });
        }
        catch (error) {
            this.handleError("saveOrUpdate", error);
        }
    }
    /* Private helper methods */
    /**
     * Map privacy policy with translation to a LocalizedPrivacyPolicy
     */
    mapToLocalizedPrivacyPolicy(privacyPolicy, translation) {
        return {
            id: privacyPolicy.id,
            title: (translation === null || translation === void 0 ? void 0 : translation.title) || privacyPolicy.title,
            description: (translation === null || translation === void 0 ? void 0 : translation.description) || privacyPolicy.description,
            image: privacyPolicy.image,
            createdAt: privacyPolicy.createdAt,
            updatedAt: privacyPolicy.updatedAt,
        };
    }
    /**
     * Extract core privacy policy data from DTO
     */
    preparePrivacyPolicyData(data) {
        return {
            title: data.title,
            description: data.description,
            image: data.image,
        };
    }
    /**
     * Handle creation or update of privacy policy translations
     */
    async handleTranslations(prisma, privacyPolicyId, translations) {
        if (!translations || translations.length === 0)
            return;
        for (const translation of translations) {
            await prisma.privacyPolicyTranslation.upsert({
                where: {
                    privacyPolicyId_languageId: {
                        privacyPolicyId: privacyPolicyId,
                        languageId: translation.languageId,
                    },
                },
                update: {
                    title: translation.title,
                    description: translation.description,
                },
                create: {
                    privacyPolicyId: privacyPolicyId,
                    languageId: translation.languageId,
                    title: translation.title,
                    description: translation.description,
                },
            });
        }
    }
};
exports.PrivacyPolicyRepository = PrivacyPolicyRepository;
exports.PrivacyPolicyRepository = PrivacyPolicyRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], PrivacyPolicyRepository);
//# sourceMappingURL=privacy-policy.repository.js.map