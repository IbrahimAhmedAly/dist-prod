"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EcommerceMapper = void 0;
class EcommerceMapper {
    /**
     * Maps Category entities to CategoryListDto objects
     */
    static toCategoryListDto(category, lang = "en") {
        // If translations exist for the requested language, use that name
        // otherwise default to the base name field
        const name = lang !== "en" && category.translations && category.translations.length > 0
            ? category.translations[0].name
            : category.name;
        return {
            id: category.id,
            name: name,
            image: category.image,
            isActive: category.isActive,
            createdAt: category.createdAt,
            updatedAt: category.updatedAt,
        };
    }
    /**
     * Maps an array of Category entities to CategoryListDto objects
     */
    static toCategoryListDtoArray(categories, lang = "en") {
        return categories.map((category) => this.toCategoryListDto(category, lang));
    }
    /**
     * Maps Product entities to ProductListDto objects
     */
    static toProductListDto(product, lang = "en") {
        // Get translated name if available
        const name = lang !== "en" && product.translations && product.translations.length > 0
            ? product.translations[0].name
            : product.name;
        // Get category name if available
        let categoryName = null;
        if (product.category) {
            categoryName =
                lang !== "en" &&
                    product.category.translations &&
                    product.category.translations.length > 0
                    ? product.category.translations[0].name
                    : product.category.name;
        }
        // Map images to array of URLs
        const images = product.images
            ? product.images.map((img) => img.image)
            : [];
        return {
            id: product.id,
            name: name,
            price: product.price ? product.price.toString() : null,
            fees: product.fees ? product.fees.toString() : null,
            discount: product.discount,
            images: images,
            isActive: product.isActive,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt,
            categoryId: product.categoryId,
            categoryName: categoryName,
        };
    }
    /**
     * Maps an array of Product entities to ProductListDto objects
     */
    static toProductListDtoArray(products, lang = "en") {
        return products.map((product) => this.toProductListDto(product, lang));
    }
}
exports.EcommerceMapper = EcommerceMapper;
//# sourceMappingURL=ecommerce.mapper.js.map