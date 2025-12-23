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
exports.TermsConditionsRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let TermsConditionsRepository = class TermsConditionsRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("termsConditions");
    }
    async getFirst() {
        try {
            // Include translations but exclude the full language object
            return this.model.findFirst({
                include: {
                    translations: {
                        select: {
                            id: true,
                            termsConditionsId: true,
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
    async getLocalized(languageCode = "en") {
        try {
            if (languageCode === "en") {
                const termsConditions = await this.model.findFirst();
                return termsConditions;
            }
            const termsConditions = await this.model.findFirst({
                include: {
                    translations: {
                        select: {
                            id: true,
                            termsConditionsId: true,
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
            if (!termsConditions)
                return null;
            const translation = termsConditions.translations[0];
            return this.mapToLocalizedTermsConditions(termsConditions, translation);
        }
        catch (error) {
            this.handleError("getLocalized", error);
        }
    }
    async saveOrUpdate(data) {
        try {
            const existing = await this.getFirst();
            await this.prisma.$transaction(async (prisma) => {
                const termsConditionsData = this.prepareTermsConditionsData(data);
                // Create or update the main terms & conditions record
                let termsConditionsRecord;
                if (existing) {
                    termsConditionsRecord = await prisma.termsConditions.update({
                        where: { id: existing.id },
                        data: Object.assign(Object.assign({}, termsConditionsData), { updatedAt: new Date() }),
                    });
                }
                else {
                    termsConditionsRecord = await prisma.termsConditions.create({
                        data: Object.assign({}, termsConditionsData),
                    });
                }
                // Handle translations if provided
                if (data.translations && data.translations.length > 0) {
                    await this.handleTranslations(prisma, termsConditionsRecord.id, data.translations);
                }
            });
        }
        catch (error) {
            this.handleError("saveOrUpdate", error);
        }
    }
    mapToLocalizedTermsConditions(termsConditions, translation) {
        return {
            id: termsConditions.id,
            title: (translation === null || translation === void 0 ? void 0 : translation.title) || termsConditions.title,
            description: (translation === null || translation === void 0 ? void 0 : translation.description) || termsConditions.description,
            image: termsConditions.image,
            createdAt: termsConditions.createdAt,
            updatedAt: termsConditions.updatedAt,
        };
    }
    prepareTermsConditionsData(data) {
        return {
            title: data.title,
            description: data.description,
            image: data.image,
        };
    }
    async handleTranslations(prisma, termsConditionsId, translations) {
        if (!translations || translations.length === 0)
            return;
        for (const translation of translations) {
            await prisma.termsConditionsTranslation.upsert({
                where: {
                    termsConditionsId_languageId: {
                        termsConditionsId: termsConditionsId,
                        languageId: translation.languageId,
                    },
                },
                update: {
                    title: translation.title,
                    description: translation.description,
                },
                create: {
                    termsConditionsId: termsConditionsId,
                    languageId: translation.languageId,
                    title: translation.title,
                    description: translation.description,
                },
            });
        }
    }
};
exports.TermsConditionsRepository = TermsConditionsRepository;
exports.TermsConditionsRepository = TermsConditionsRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], TermsConditionsRepository);
//# sourceMappingURL=terms-conditions.repository.js.map