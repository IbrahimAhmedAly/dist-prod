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
exports.GalleryRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let GalleryRepository = class GalleryRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("gallery");
    }
    async createGallery(data) {
        var _a;
        try {
            return await this.prisma.gallery.create({
                data: {
                    title: data.title,
                    bannerImage: data.bannerImage,
                    images: {
                        create: data.images.map((image) => ({
                            image,
                        })),
                    },
                    translations: {
                        create: ((_a = data.translations) === null || _a === void 0 ? void 0 : _a.map((translation) => ({
                            languageId: translation.languageId,
                            title: translation.title,
                        }))) || [],
                    },
                },
                include: {
                    images: true,
                    translations: true,
                },
            });
        }
        catch (error) {
            this.handleError("createGallery", error);
        }
    }
    async updateGallery(id, data) {
        var _a;
        try {
            // First delete existing images and translations
            await this.prisma.$transaction([
                this.prisma.galleryImage.deleteMany({
                    where: { galleryId: id },
                }),
                this.prisma.galleryTranslation.deleteMany({
                    where: { galleryId: id },
                }),
            ]);
            // Then update the gallery with new data
            return await this.prisma.gallery.update({
                where: { id },
                data: {
                    title: data.title,
                    bannerImage: data.bannerImage,
                    images: {
                        create: data.images.map((image) => ({
                            image,
                        })),
                    },
                    translations: {
                        create: ((_a = data.translations) === null || _a === void 0 ? void 0 : _a.map((translation) => ({
                            languageId: translation.languageId,
                            title: translation.title,
                        }))) || [],
                    },
                },
                include: {
                    images: true,
                    translations: true,
                },
            });
        }
        catch (error) {
            this.handleError("updateGallery", error);
        }
    }
    async getGalleries(page, limit) {
        try {
            const skip = (page - 1) * limit;
            const [total, items] = await Promise.all([
                this.prisma.gallery.count(),
                this.prisma.gallery.findMany({
                    skip,
                    take: limit,
                    include: {
                        _count: {
                            select: { images: true },
                        },
                    },
                    orderBy: { createdAt: "desc" },
                }),
            ]);
            const galleries = items.map((item) => ({
                id: item.id,
                title: item.title,
                bannerImage: item.bannerImage,
                imagesCount: item._count.images,
                createdAt: item.createdAt,
                updatedAt: item.updatedAt,
            }));
            return {
                items: galleries,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasNextPage: skip + limit < total,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("getGalleries", error);
        }
    }
    async getGalleryById(id) {
        try {
            return await this.prisma.gallery.findUnique({
                where: { id },
                include: {
                    images: true,
                    translations: true,
                },
            });
        }
        catch (error) {
            this.handleError("getGalleryById", error);
        }
    }
};
exports.GalleryRepository = GalleryRepository;
exports.GalleryRepository = GalleryRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], GalleryRepository);
//# sourceMappingURL=gallery.repository.js.map