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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let ProductRepository = class ProductRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("product");
    }
    async createProduct(data) {
        try {
            const _a = data, { translations, images, videos, variantCombinations } = _a, productData = __rest(_a, ["translations", "images", "videos", "variantCombinations"]);
            await this.prisma.$transaction(async (tx) => {
                var _a;
                // Create the product without relations
                const product = await tx.product.create({
                    data: Object.assign(Object.assign({}, productData), { isActive: (_a = productData.isActive) !== null && _a !== void 0 ? _a : true }),
                });
                // Add translations if provided
                if (translations && translations.length > 0) {
                    await tx.productTranslation.createMany({
                        data: translations.map((translation) => ({
                            productId: product.id,
                            languageId: translation.languageId,
                            name: translation.name,
                            description: translation.description || null,
                            features: translation.features || null,
                        })),
                    });
                }
                // Add images if provided for physical products
                if (images && images.length > 0) {
                    await tx.image.createMany({
                        data: images.map((img) => ({
                            productId: product.id,
                            image: img.image,
                        })),
                    });
                }
                // Add videos if provided for digital products
                if (videos && videos.length > 0) {
                    await tx.video.createMany({
                        data: videos.map((video) => ({
                            productId: product.id,
                            name: video.name,
                            url: video.url,
                            duration: video.duration,
                        })),
                    });
                }
                // Add variant combinations if provided for physical products
                if (variantCombinations && variantCombinations.length > 0) {
                    for (const combination of variantCombinations) {
                        // Create the variant combination
                        // Fix: Use the correct Prisma model name
                        const newCombination = await tx.productVariantCombination.create({
                            data: {
                                productId: product.id,
                                stock: combination.stock,
                                amount: combination.amount,
                                cost: combination.cost || null,
                                price: combination.price || null,
                            },
                        });
                        // Create the attribute associations for this combination
                        if (combination.attributes && combination.attributes.length > 0) {
                            await tx.productVariantAttribute.createMany({
                                data: combination.attributes.map((attr) => ({
                                    combinationId: newCombination.id,
                                    variantAttributeId: attr.variantAttributeId,
                                })),
                            });
                        }
                    }
                }
            });
        }
        catch (error) {
            this.handleError("createProduct", error);
        }
    }
    async updateProduct(id, data) {
        try {
            const _a = data, { translations, images, videos, variantCombinations } = _a, productData = __rest(_a, ["translations", "images", "videos", "variantCombinations"]);
            await this.prisma.$transaction(async (tx) => {
                // Update the product without relations
                await tx.product.update({
                    where: { id },
                    data: productData,
                });
                // Handle translations if provided
                if (translations && translations.length > 0) {
                    // Delete existing translations
                    await tx.productTranslation.deleteMany({
                        where: { productId: id },
                    });
                    // Add new translations
                    await tx.productTranslation.createMany({
                        data: translations.map((translation) => ({
                            productId: id,
                            languageId: translation.languageId,
                            name: translation.name,
                            description: translation.description || null,
                            features: translation.features || null,
                        })),
                    });
                }
                // Handle images if provided
                if (images && images.length > 0) {
                    // Delete existing images
                    await tx.image.deleteMany({
                        where: { productId: id },
                    });
                    // Add new images
                    await tx.image.createMany({
                        data: images.map((img) => ({
                            productId: id,
                            image: img.image,
                        })),
                    });
                }
                // Handle videos if provided
                if (videos && videos.length > 0) {
                    // Delete existing videos
                    await tx.video.deleteMany({
                        where: { productId: id },
                    });
                    // Add new videos
                    await tx.video.createMany({
                        data: videos.map((video) => ({
                            productId: id,
                            name: video.name,
                            url: video.url,
                            duration: video.duration,
                        })),
                    });
                }
                // Handle variant combinations if provided
                if (variantCombinations !== undefined) {
                    // Delete all existing variant combinations and their attributes
                    // Fix: Use the correct Prisma model name
                    const existingCombinations = await tx.productVariantCombination.findMany({
                        where: { productId: id },
                        select: { id: true },
                    });
                    for (const combo of existingCombinations) {
                        await tx.productVariantAttribute.deleteMany({
                            where: { combinationId: combo.id },
                        });
                    }
                    await tx.productVariantCombination.deleteMany({
                        where: { productId: id },
                    });
                    // Create new variant combinations if provided
                    if (variantCombinations && variantCombinations.length > 0) {
                        for (const combination of variantCombinations) {
                            // Fix: Use the correct Prisma model name
                            const newCombination = await tx.productVariantCombination.create({
                                data: {
                                    productId: id,
                                    stock: combination.stock,
                                    amount: combination.amount,
                                    cost: combination.cost || null,
                                    price: combination.price || null,
                                },
                            });
                            // Create the attribute associations for this combination
                            if (combination.attributes && combination.attributes.length > 0) {
                                await tx.productVariantAttribute.createMany({
                                    data: combination.attributes.map((attr) => ({
                                        combinationId: newCombination.id,
                                        variantAttributeId: attr.variantAttributeId,
                                    })),
                                });
                            }
                        }
                    }
                }
            });
        }
        catch (error) {
            this.handleError("updateProduct", error);
        }
    }
    // Override findById to include all relations
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    translations: true,
                    images: true,
                    videos: true,
                    ProductVariantCombination: {
                        include: {
                            attributes: {
                                include: {
                                    variantAttribute: true,
                                },
                            },
                        },
                    },
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
};
exports.ProductRepository = ProductRepository;
exports.ProductRepository = ProductRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ProductRepository);
//# sourceMappingURL=product.repository.js.map