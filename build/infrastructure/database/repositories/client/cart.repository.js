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
exports.CartRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let CartRepository = class CartRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("cart");
    }
    /**
     * Find cart with complete details including items, products, and localized content
     */
    async findCartWithDetails(userId, lang = "en") {
        try {
            const includeOptions = this.buildCartIncludeOptions(lang);
            // Use Prisma directly since BaseRepository.findOne doesn't support include
            const cart = await this.prisma.cart.findFirst({
                where: { userId },
                include: includeOptions,
            });
            return cart;
        }
        catch (error) {
            this.handleError("findCartWithDetails", error);
        }
    }
    /**
     * Build the include options based on language
     * @private
     */
    buildCartIncludeOptions(lang) {
        // Base include options structure that works for both cases
        const includeOptions = {
            items: {
                include: {
                    product: {
                        include: {
                            images: true,
                        },
                    },
                },
            },
        };
        return includeOptions;
    }
    /**
     * Find a cart item by ID
     */
    async findCartItemById(id) {
        try {
            return await this.prisma.cartItem.findUnique({
                where: { id },
            });
        }
        catch (error) {
            this.handleError("findCartItemById", error);
        }
    }
    /**
     * Find cart items for a cart with appropriate product details
     */
    async findCartItems(cartId, lang = "en") {
        try {
            const include = this.buildCartItemIncludeOptions(lang);
            return await this.prisma.cartItem.findMany({
                where: { cartId },
                include,
                orderBy: { createdAt: "desc" },
            });
        }
        catch (error) {
            this.handleError("findCartItems", error);
        }
    }
    /**
     * Build include options for cart items based on language
     * @private
     */
    buildCartItemIncludeOptions(lang) {
        // Build the include object correctly from the start
        if (lang === "en") {
            // For English, simple include without translations
            return {
                product: {
                    include: {
                        images: true,
                        category: true,
                    },
                },
            };
        }
        else {
            // For non-English, include translations
            return {
                product: {
                    include: {
                        images: true,
                        category: {
                            include: {
                                translations: {
                                    where: { languageId: lang },
                                },
                            },
                        },
                        translations: {
                            where: { languageId: lang },
                        },
                    },
                },
            };
        }
    }
    /**
     * Find a specific cart item
     */
    async findCartItem(where) {
        try {
            return await this.prisma.cartItem.findFirst({
                where,
            });
        }
        catch (error) {
            this.handleError("findCartItem", error);
        }
    }
    /**
     * Create a new cart item
     */
    async createCartItem(data) {
        try {
            return await this.prisma.cartItem.create({
                data: Object.assign(Object.assign({}, data), { createdAt: new Date(), updatedAt: new Date() }),
            });
        }
        catch (error) {
            this.handleError("createCartItem", error);
        }
    }
    /**
     * Update a cart item
     */
    async updateCartItem(id, data) {
        try {
            return await this.prisma.cartItem.update({
                where: { id },
                data: Object.assign(Object.assign({}, data), { updatedAt: new Date() }),
            });
        }
        catch (error) {
            this.handleError("updateCartItem", error);
        }
    }
    /**
     * Delete a cart item
     */
    async deleteCartItem(id) {
        try {
            return await this.prisma.cartItem.delete({
                where: { id },
            });
        }
        catch (error) {
            this.handleError("deleteCartItem", error);
        }
    }
    /**
     * Delete all cart items for a cart
     */
    async deleteAllCartItems(cartId) {
        try {
            return await this.prisma.cartItem.deleteMany({
                where: { cartId },
            });
        }
        catch (error) {
            this.handleError("deleteAllCartItems", error);
        }
    }
};
exports.CartRepository = CartRepository;
exports.CartRepository = CartRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], CartRepository);
//# sourceMappingURL=cart.repository.js.map