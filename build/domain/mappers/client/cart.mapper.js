"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartMapper = void 0;
const ecommerce_mapper_1 = require("./ecommerce.mapper");
class CartMapper {
    /**
     * Maps Cart entity to CartDto
     */
    static toCartDto(cart, cartItems, lang = "en") {
        // Map cart items
        const mappedItems = cartItems.map((item) => {
            const mappedItem = {
                id: item.id,
                itemType: item.itemType,
                quantity: item.quantity,
                unitPrice: item.unitPrice ? parseFloat(item.unitPrice.toString()) : 0,
                totalPrice: item.totalPrice
                    ? parseFloat(item.totalPrice.toString())
                    : 0,
                createdAt: item.createdAt,
                updatedAt: item.updatedAt,
            };
            // Add product details if this is a product item
            if (item.itemType === "PRODUCT" && item.product) {
                mappedItem.productId = item.productId;
                mappedItem.product = ecommerce_mapper_1.EcommerceMapper.toProductListDto(item.product, lang);
            }
            // Add program details if this is a program item (future implementation)
            if (item.itemType === "PROGRAM") {
                mappedItem.programId = item.programId;
                mappedItem.programType = item.programType;
                // We'll add program mapping logic in the future
            }
            return mappedItem;
        });
        // Calculate totals
        const totalItems = mappedItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = mappedItems.reduce((sum, item) => sum + item.totalPrice, 0);
        return {
            id: cart.id,
            userId: cart.userId,
            items: mappedItems,
            totalItems,
            totalPrice,
            createdAt: cart.createdAt,
            updatedAt: cart.updatedAt,
        };
    }
}
exports.CartMapper = CartMapper;
//# sourceMappingURL=cart.mapper.js.map