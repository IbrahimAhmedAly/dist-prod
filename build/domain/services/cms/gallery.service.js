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
exports.GalleryService = void 0;
const tsyringe_1 = require("tsyringe");
const gallery_repository_1 = require("@/infrastructure/database/repositories/cms/gallery.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let GalleryService = class GalleryService {
    constructor(galleryRepository) {
        this.galleryRepository = galleryRepository;
    }
    async createGallery(data) {
        var _a;
        // Validate that English translations are not included in translations array
        if ((_a = data.translations) === null || _a === void 0 ? void 0 : _a.some((t) => t.languageId === "en")) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.gallery.errors.englishInTranslations);
        }
        return this.galleryRepository.createGallery(data);
    }
    async updateGallery(id, data) {
        var _a;
        const gallery = await this.galleryRepository.findById(id);
        if (!gallery) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.gallery.errors.notFound);
        }
        // Validate that English translations are not included in translations array
        if ((_a = data.translations) === null || _a === void 0 ? void 0 : _a.some((t) => t.languageId === "en")) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.gallery.errors.englishInTranslations);
        }
        return this.galleryRepository.updateGallery(id, data);
    }
    async deleteGallery(id) {
        const gallery = await this.galleryRepository.findById(id);
        if (!gallery) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.gallery.errors.notFound);
        }
        await this.galleryRepository.delete(id);
    }
    async getGalleries(page, limit) {
        return this.galleryRepository.getGalleries(page, limit);
    }
    async getGalleryById(id) {
        const gallery = await this.galleryRepository.getGalleryById(id);
        if (!gallery) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.gallery.errors.notFound);
        }
        return gallery;
    }
};
exports.GalleryService = GalleryService;
exports.GalleryService = GalleryService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("GalleryRepository")),
    __metadata("design:paramtypes", [gallery_repository_1.GalleryRepository])
], GalleryService);
//# sourceMappingURL=gallery.service.js.map