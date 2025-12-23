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
exports.AboutRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let AboutRepository = class AboutRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("about");
    }
    async getFirst() {
        try {
            // Include translations but only include the languageId, not the full language object
            return this.model.findFirst({
                include: {
                    translations: {
                        select: {
                            id: true,
                            aboutId: true,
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
    // This method is kept for backward compatibility but it's not the primary method anymore
    async getLocalized(languageCode = "en") {
        try {
            if (languageCode === "en") {
                const about = await this.model.findFirst();
                return about;
            }
            const about = await this.model.findFirst({
                include: {
                    translations: {
                        select: {
                            id: true,
                            aboutId: true,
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
            if (!about)
                return null;
            const translation = about.translations[0];
            return this.mapToLocalizedAbout(about, translation);
        }
        catch (error) {
            this.handleError("getLocalized", error);
        }
    }
    async saveOrUpdate(data) {
        try {
            const existing = await this.getFirst();
            return await this.prisma.$transaction(async (prisma) => {
                const aboutData = this.prepareAboutData(data);
                // Create or update the main about record
                let aboutRecord;
                if (existing) {
                    aboutRecord = await prisma.about.update({
                        where: { id: existing.id },
                        data: Object.assign(Object.assign({}, aboutData), { updatedAt: new Date() }),
                    });
                }
                else {
                    aboutRecord = await prisma.about.create({
                        data: Object.assign({}, aboutData),
                    });
                }
                // Handle translations if provided
                if (data.translations && data.translations.length > 0) {
                    await this.handleTranslations(prisma, aboutRecord.id, data.translations);
                }
                return aboutRecord;
            });
        }
        catch (error) {
            this.handleError("saveOrUpdate", error);
        }
    }
    mapToLocalizedAbout(about, translation) {
        return {
            id: about.id,
            title: (translation === null || translation === void 0 ? void 0 : translation.title) || about.title,
            description: (translation === null || translation === void 0 ? void 0 : translation.description) || about.description,
            image: about.image,
            totalActiveStudents: about.totalActiveStudents,
            availableProgramsAndCamps: about.availableProgramsAndCamps,
            availableEducationalCourses: about.availableEducationalCourses,
            createdAt: about.createdAt,
            updatedAt: about.updatedAt,
        };
    }
    prepareAboutData(data) {
        return {
            title: data.title,
            description: data.description,
            image: data.image,
            totalActiveStudents: data.totalActiveStudents,
            availableProgramsAndCamps: data.availableProgramsAndCamps,
            availableEducationalCourses: data.availableEducationalCourses,
        };
    }
    async handleTranslations(prisma, aboutId, translations) {
        if (!translations || translations.length === 0)
            return;
        for (const translation of translations) {
            await prisma.aboutTranslation.upsert({
                where: {
                    aboutId_languageId: {
                        aboutId: aboutId,
                        languageId: translation.languageId,
                    },
                },
                update: {
                    title: translation.title,
                    description: translation.description,
                },
                create: {
                    aboutId: aboutId,
                    languageId: translation.languageId,
                    title: translation.title,
                    description: translation.description,
                },
            });
        }
    }
};
exports.AboutRepository = AboutRepository;
exports.AboutRepository = AboutRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], AboutRepository);
//# sourceMappingURL=about.repository.js.map