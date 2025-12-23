"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const pos_routes_1 = __importDefault(require("./pos.routes"));
const pos_effective_user_routes_1 = __importDefault(require("./pos-effective-user.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/pos-management",
        route: pos_routes_1.default,
    },
    {
        path: "/effective-user",
        route: pos_effective_user_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map