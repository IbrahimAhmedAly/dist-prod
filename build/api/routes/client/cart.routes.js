"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const cart_controller_1 = require("@/api/controllers/client/cart.controller");
const authenticate_middleware_1 = require("@/api/middlewares/authenticate.middleware");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const cart_validator_1 = require("@/api/validators/client/cart.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(cart_controller_1.CartController);
router.use(authenticate_middleware_1.authenticate);
router.use(validateLanguage_1.validateLanguage);
// Cart routes
router.get("/", controller.getCart);
router.post("/add", (0, validateRequest_1.validateRequest)((0, cart_validator_1.addToCartSchema)(), "body"), controller.addToCart);
router.put("/items/:id", (0, validateRequest_1.validateRequest)((0, cart_validator_1.updateCartItemSchema)(), "body"), controller.updateCartItemQuantity);
router.delete("/items/:id", controller.removeFromCart);
router.delete("/", controller.clearCart);
exports.default = router;
//# sourceMappingURL=cart.routes.js.map