"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zone_routes_1 = __importDefault(require("./zone.routes"));
const zone_group_routes_1 = __importDefault(require("./zone-group.routes"));
const zone_to_zone_group_routes_1 = __importDefault(require("./zone-to-zone-group.routes"));
const academic_year_routes_1 = __importDefault(require("./academic-year.routes"));
const teacher_routes_1 = __importDefault(require("./teacher.routes"));
const auth_routes_1 = __importDefault(require("./auth.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/auth",
        route: auth_routes_1.default,
    },
    {
        path: "/zone",
        route: zone_routes_1.default,
    },
    {
        path: "/zone-group",
        route: zone_group_routes_1.default,
    },
    {
        path: "/zone-to-zone-group",
        route: zone_to_zone_group_routes_1.default,
    },
    {
        path: "/academic-year",
        route: academic_year_routes_1.default,
    },
    {
        path: "/teacher-management",
        route: teacher_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map