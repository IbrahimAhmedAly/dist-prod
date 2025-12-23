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
exports.CartService = void 0;
const tsyringe_1 = require("tsyringe");
const cart_repository_1 = require("@/infrastructure/database/repositories/client/cart.repository");
const product_repository_1 = require("@/infrastructure/database/repositories/client/product.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const cart_messages_1 = require("@/utils/i18n/client/cart.messages");
const cart_mapper_1 = require("@/domain/mappers/client/cart.mapper");
let CartService = class CartService {
    constructor(cartRepository, productRepository) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
    }
    async addToCart(userId, dto) {
        try {
            // Validate product exists and is active
            const product = await this.productRepository.findOne({
                id: dto.productId,
                isActive: true,
            });
            if (!product) {
                throw ApplicationError_1.ApplicationError.NotFound(cart_messages_1.cartMessages.cart.errors.productNotFound);
            }
            // Check quantity
            if (dto.quantity <= 0) {
                throw ApplicationError_1.ApplicationError.BadRequest(cart_messages_1.cartMessages.cart.errors.invalidQuantity);
            }
            // Check if product has stock (if it's a physical product)
            if (product.type === "PHYSICAL" && product.stock !== null) {
                if (product.stock < dto.quantity) {
                    throw ApplicationError_1.ApplicationError.BadRequest(cart_messages_1.cartMessages.cart.errors.insufficientStock);
                }
            }
            // Get user's cart or create one
            let cart = await this.cartRepository.findOne({ userId });
            if (!cart) {
                cart = await this.cartRepository.create({ userId });
            }
            // Calculate prices
            const unitPrice = product.price || 0;
            const totalPrice = unitPrice * dto.quantity;
            // Check if product is already in cart
            const existingCartItem = await this.cartRepository.findCartItem({
                cartId: cart.id,
                productId: dto.productId,
                itemType: "PRODUCT",
            });
            if (existingCartItem) {
                // Update quantity if product is already in cart
                await this.cartRepository.updateCartItem(existingCartItem.id, {
                    quantity: existingCartItem.quantity + dto.quantity,
                    totalPrice: existingCartItem.totalPrice + totalPrice,
                });
            }
            else {
                // Add new cart item
                await this.cartRepository.createCartItem({
                    cartId: cart.id,
                    itemType: "PRODUCT",
                    productId: dto.productId,
                    quantity: dto.quantity,
                    unitPrice,
                    totalPrice,
                });
            }
            // Return updated cart
            return await this.getCart(userId);
        }
        catch (error) {
            this.handleServiceError(error, cart_messages_1.cartMessages.cart.errors.addToCartFailed);
        }
    }
    async getCart(userId, lang = "en") {
        try {
            // Use the repository method that encapsulates query building
            const cart = await this.cartRepository.findCartWithDetails(userId, lang);
            if (!cart) {
                // Create a new cart if user doesn't have one
                const newCart = await this.cartRepository.create({ userId });
                return cart_mapper_1.CartMapper.toCartDto(newCart, [], lang);
            }
            // The cart now comes with items included
            const cartItems = cart.items || [];
            return cart_mapper_1.CartMapper.toCartDto(cart, cartItems, lang);
        }
        catch (error) {
            this.handleServiceError(error, cart_messages_1.cartMessages.cart.errors.getCartFailed);
        }
    }
    async updateCartItemQuantity(userId, cartItemId, quantity) {
        try {
            // Validate quantity
            if (quantity <= 0) {
                throw ApplicationError_1.ApplicationError.BadRequest(cart_messages_1.cartMessages.cart.errors.invalidQuantity);
            }
            // Check if cart item exists and belongs to user
            const cartItem = await this.cartRepository.findCartItemById(cartItemId);
            if (!cartItem) {
                throw ApplicationError_1.ApplicationError.NotFound(cart_messages_1.cartMessages.cart.errors.cartItemNotFound);
            }
            // Verify cart belongs to user
            const cart = await this.cartRepository.findById(cartItem.cartId);
            if (!cart || cart.userId !== userId) {
                throw ApplicationError_1.ApplicationError.Forbidden(cart_messages_1.cartMessages.cart.errors.unauthorized);
            }
            // If it's a product, check stock
            if (cartItem.itemType === "PRODUCT" && cartItem.productId) {
                const product = await this.productRepository.findById(cartItem.productId);
                if (product && product.type === "PHYSICAL" && product.stock !== null) {
                    if (product.stock < quantity) {
                        throw ApplicationError_1.ApplicationError.BadRequest(cart_messages_1.cartMessages.cart.errors.insufficientStock);
                    }
                }
            }
            // Calculate new total price
            const newTotalPrice = cartItem.unitPrice * quantity;
            // Update cart item
            await this.cartRepository.updateCartItem(cartItemId, {
                quantity,
                totalPrice: newTotalPrice,
            });
            // Return updated cart
            return await this.getCart(userId);
        }
        catch (error) {
            this.handleServiceError(error, cart_messages_1.cartMessages.cart.errors.updateCartFailed);
        }
    }
    async removeFromCart(userId, cartItemId) {
        try {
            // Check if cart item exists and belongs to user
            const cartItem = await this.cartRepository.findCartItemById(cartItemId);
            if (!cartItem) {
                throw ApplicationError_1.ApplicationError.NotFound(cart_messages_1.cartMessages.cart.errors.cartItemNotFound);
            }
            // Verify cart belongs to user
            const cart = await this.cartRepository.findById(cartItem.cartId);
            if (!cart || cart.userId !== userId) {
                throw ApplicationError_1.ApplicationError.Forbidden(cart_messages_1.cartMessages.cart.errors.unauthorized);
            }
            // Remove cart item
            await this.cartRepository.deleteCartItem(cartItemId);
            // Return updated cart
            return await this.getCart(userId);
        }
        catch (error) {
            this.handleServiceError(error, cart_messages_1.cartMessages.cart.errors.removeFromCartFailed);
        }
    }
    async clearCart(userId) {
        try {
            // Get user's cart
            const cart = await this.cartRepository.findOne({ userId });
            if (!cart) {
                return; // No cart to clear
            }
            // Delete all cart items
            await this.cartRepository.deleteAllCartItems(cart.id);
        }
        catch (error) {
            this.handleServiceError(error, cart_messages_1.cartMessages.cart.errors.clearCartFailed);
        }
    }
    /**
     * Standardized error handling for service methods
     */
    handleServiceError(error, defaultMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        throw ApplicationError_1.ApplicationError.Internal(defaultMessage);
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("CartRepository")),
    __param(1, (0, tsyringe_1.inject)("ProductRepository")),
    __metadata("design:paramtypes", [cart_repository_1.CartRepository,
        product_repository_1.ProductRepository])
], CartService);
//# sourceMappingURL=cart.service.js.map