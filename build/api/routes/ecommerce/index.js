"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_routes_1 = __importDefault(require("./category.routes"));
const variant_routes_1 = __importDefault(require("./variant.routes"));
const product_routes_1 = __importDefault(require("./product.routes"));
const product_group_routes_1 = __importDefault(require("./product-group.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/category",
        route: category_routes_1.default,
    },
    {
        path: "/variant",
        route: variant_routes_1.default,
    },
    {
        path: "/product",
        route: product_routes_1.default,
    },
    {
        path: "/product-group",
        route: product_group_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map