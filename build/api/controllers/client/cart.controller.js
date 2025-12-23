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
exports.CartController = void 0;
const tsyringe_1 = require("tsyringe");
const BaseController_1 = require("@/api/controllers/BaseController");
const cart_messages_1 = require("@/utils/i18n/client/cart.messages");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const controller_wrappers_1 = require("@/api/middlewares/controller-wrappers");
let CartController = class CartController extends BaseController_1.BaseController {
    constructor(cartService) {
        super();
        this.cartService = cartService;
        /**
         * Get user's cart
         */
        this.getCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const userId = req.user.userId;
            const lang = res.locals.lang || "en";
            const cart = await this.cartService.getCart(userId, lang);
            success_interceptor_1.SuccessInterceptor.send(res, cart, cart_messages_1.cartMessages.cart.retrieved);
        }, cart_messages_1.cartMessages.cart.errors.getCartFailed);
        /**
         * Add a product to cart
         */
        this.addToCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const userId = req.user.userId;
            const dto = req.body;
            const cart = await this.cartService.addToCart(userId, dto);
            success_interceptor_1.SuccessInterceptor.send(res, cart, cart_messages_1.cartMessages.cart.addedToCart);
        }, cart_messages_1.cartMessages.cart.errors.addToCartFailed);
        /**
         * Update cart item quantity
         */
        this.updateCartItemQuantity = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const userId = req.user.userId;
            const cartItemId = req.params.id;
            const { quantity } = req.body;
            const cart = await this.cartService.updateCartItemQuantity(userId, cartItemId, quantity);
            success_interceptor_1.SuccessInterceptor.send(res, cart, cart_messages_1.cartMessages.cart.updated);
        }, cart_messages_1.cartMessages.cart.errors.updateCartFailed);
        /**
         * Remove item from cart
         */
        this.removeFromCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const userId = req.user.userId;
            const cartItemId = req.params.id;
            const cart = await this.cartService.removeFromCart(userId, cartItemId);
            success_interceptor_1.SuccessInterceptor.send(res, cart, cart_messages_1.cartMessages.cart.itemRemoved);
        }, cart_messages_1.cartMessages.cart.errors.removeFromCartFailed);
        /**
         * Clear cart
         */
        this.clearCart = (0, controller_wrappers_1.authCatchAsync)(async (req, res) => {
            const userId = req.user.userId;
            await this.cartService.clearCart(userId);
            success_interceptor_1.SuccessInterceptor.send(res, undefined, cart_messages_1.cartMessages.cart.cleared);
        }, cart_messages_1.cartMessages.cart.errors.clearCartFailed);
    }
};
exports.CartController = CartController;
exports.CartController = CartController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ICartService")),
    __metadata("design:paramtypes", [Object])
], CartController);
//# sourceMappingURL=cart.controller.js.map