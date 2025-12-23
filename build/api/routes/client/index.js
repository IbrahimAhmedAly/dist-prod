"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const booking_routes_1 = __importDefault(require("./booking.routes"));
const student_routes_1 = __importDefault(require("./student.routes"));
const ecommerce_routes_1 = __importDefault(require("./ecommerce.routes"));
const cart_routes_1 = __importDefault(require("./cart.routes"));
const teacher_routes_1 = __importDefault(require("./teacher.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/auth",
        route: auth_routes_1.default,
    },
    {
        path: "/booking",
        route: booking_routes_1.default,
    },
    {
        path: "/booking/student",
        route: student_routes_1.default,
    },
    {
        path: "/ecommerce",
        route: ecommerce_routes_1.default,
    },
    {
        path: "/cart",
        route: cart_routes_1.default,
    },
    {
        path: "/teacher",
        route: teacher_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map