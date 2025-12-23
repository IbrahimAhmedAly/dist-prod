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
exports.BannerRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const banner_mapper_1 = require("@/domain/mappers/cms/banner.mapper");
let BannerRepository = class BannerRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("banner");
    }
    async createBanners(data) {
        try {
            const createdBanners = await Promise.all(data.banners.map((banner) => this.model.create({
                data: {
                    image: banner.image,
                    textEn: banner.textEn,
                    textAr: banner.textAr,
                    hasText: banner.hasText,
                    hasButton: banner.hasButton,
                    bannerPlatform: banner.bannerPlatform,
                },
            })));
            return createdBanners;
        }
        catch (error) {
            this.handleError("createBanners", error);
        }
    }
    async updateBanners(data) {
        try {
            await this.model.deleteMany({});
            const updatedBanners = await Promise.all(data.banners.map((banner) => this.model.create({
                data: {
                    image: banner.image,
                    textEn: banner.textEn,
                    textAr: banner.textAr,
                    hasText: banner.hasText,
                    hasButton: banner.hasButton,
                    bannerPlatform: banner.bannerPlatform,
                },
            })));
            return updatedBanners;
        }
        catch (error) {
            this.handleError("updateBanners", error);
        }
    }
    async getAllBanners() {
        try {
            const banners = await this.model.findMany({});
            return banner_mapper_1.BannerMapper.toDtoList(banners);
        }
        catch (error) {
            this.handleError("getAllBanners", error);
        }
    }
};
exports.BannerRepository = BannerRepository;
exports.BannerRepository = BannerRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], BannerRepository);
//# sourceMappingURL=banner.repository.js.map