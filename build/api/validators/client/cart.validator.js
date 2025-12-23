"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCartItemSchema = exports.addToCartSchema = void 0;
const zod_1 = require("zod");
/**
 * Validation error messages in English
 */
const validationMessages = {
    productIdRequired: "Product ID is required",
    invalidProductId: "Invalid product ID format",
    quantityRequired: "Quantity is required",
    invalidQuantity: "Quantity must be a positive number",
};
/**
 * Validation schema for adding to cart
 */
const addToCartSchema = () => {
    return zod_1.z.object({
        productId: zod_1.z.string({
            required_error: validationMessages.productIdRequired,
            invalid_type_error: validationMessages.invalidProductId,
        }),
        quantity: zod_1.z
            .number({
            required_error: validationMessages.quantityRequired,
            invalid_type_error: validationMessages.invalidQuantity,
        })
            .positive(validationMessages.invalidQuantity),
    });
};
exports.addToCartSchema = addToCartSchema;
/**
 * Validation schema for updating cart item quantity
 */
const updateCartItemSchema = () => {
    return zod_1.z.object({
        quantity: zod_1.z
            .number({
            required_error: validationMessages.quantityRequired,
            invalid_type_error: validationMessages.invalidQuantity,
        })
            .positive(validationMessages.invalidQuantity),
    });
};
exports.updateCartItemSchema = updateCartItemSchema;
//# sourceMappingURL=cart.validator.js.map