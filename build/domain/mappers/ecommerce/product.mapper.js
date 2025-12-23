"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductMapper = void 0;
class ProductMapper {
    static toListDto(entity) {
        var _a;
        return {
            id: entity.id,
            type: entity.type,
            name: entity.name,
            price: entity.price,
            discount: entity.discount,
            description: entity.description,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            packageImage: entity.packageImage,
            images: (_a = entity.images) === null || _a === void 0 ? void 0 : _a.map((img) => ({ image: img.image })),
            translations: entity.translations
                ? entity.translations.map((t) => ({
                    languageId: t.languageId,
                    name: t.name,
                    description: t.description || undefined,
                    features: t.features || undefined,
                }))
                : [],
        };
    }
    static toDetailDto(entity) {
        var _a, _b, _c;
        return {
            id: entity.id,
            type: entity.type,
            name: entity.name,
            price: entity.price,
            discount: entity.discount,
            description: entity.description,
            isActive: entity.isActive,
            addOnGroup: entity.addOnGroup,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            // Physical product fields
            categoryId: entity.categoryId,
            stock: entity.stock,
            sku: entity.sku,
            hasVariants: entity.hasVariants,
            variantId: entity.variantId,
            availableForDelivery: entity.availableForDelivery,
            images: (_a = entity.images) === null || _a === void 0 ? void 0 : _a.map((img) => ({ image: img.image })),
            // Variant combinations for physical products
            // Fix: Use the correct Prisma relation name from database
            variantCombinations: (_b = entity.ProductVariantCombination) === null || _b === void 0 ? void 0 : _b.map((combo) => ({
                id: combo.id,
                stock: combo.stock,
                amount: combo.amount,
                cost: combo.cost,
                price: combo.price,
                attributes: combo.attributes.map((attr) => ({
                    variantAttributeId: attr.variantAttribute.id,
                    type: attr.variantAttribute.type,
                    name: attr.variantAttribute.name,
                    nameAr: attr.variantAttribute.nameAr,
                    colorCode: attr.variantAttribute.colorCode || undefined,
                })),
            })),
            // Service product fields
            cost: entity.cost,
            fees: entity.fees,
            withQty: entity.withQty,
            qty: entity.qty,
            // Digital product fields
            subjectId: entity.subjectId,
            grade: entity.grade,
            numberOfVideos: entity.numberOfVideos,
            videos: (_c = entity.videos) === null || _c === void 0 ? void 0 : _c.map((video) => ({
                name: video.name,
                url: video.url,
                duration: video.duration,
            })),
            // Package product fields
            subjects: entity.subjects,
            grades: entity.grades,
            features: entity.features,
            packageImage: entity.packageImage,
            // Translations - convert null to undefined
            translations: entity.translations
                ? entity.translations.map((t) => ({
                    languageId: t.languageId,
                    name: t.name,
                    description: t.description || undefined,
                    features: t.features || undefined,
                }))
                : [],
        };
    }
    static toListDtoArray(entities) {
        return entities.map((entity) => this.toListDto(entity));
    }
}
exports.ProductMapper = ProductMapper;
//# sourceMappingURL=product.mapper.js.map