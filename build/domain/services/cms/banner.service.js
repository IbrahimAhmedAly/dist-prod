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
exports.BannerService = void 0;
const tsyringe_1 = require("tsyringe");
const banner_repository_1 = require("@/infrastructure/database/repositories/cms/banner.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let BannerService = class BannerService {
    constructor(bannerRepository) {
        this.bannerRepository = bannerRepository;
    }
    async createBanner(data) {
        return this.bannerRepository.createBanners(data);
    }
    async updateBanner(data) {
        return this.bannerRepository.updateBanners(data);
    }
    async deleteBanner(id) {
        const banner = await this.bannerRepository.findById(id);
        if (!banner) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.banners.errors.notFound);
        }
        await this.bannerRepository.delete(id);
    }
    async getAllBanners() {
        return this.bannerRepository.getAllBanners();
    }
    async getBannerById(id) {
        const banner = await this.bannerRepository.findById(id);
        if (!banner) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.banners.errors.notFound);
        }
        return banner;
    }
};
exports.BannerService = BannerService;
exports.BannerService = BannerService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("BannerRepository")),
    __metadata("design:paramtypes", [banner_repository_1.BannerRepository])
], BannerService);
//# sourceMappingURL=banner.service.js.map