"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const vehicles_routes_1 = __importDefault(require("./vehicles.routes"));
const operation_departments_routes_1 = __importDefault(require("./operation-departments.routes"));
const nurses_routes_1 = __importDefault(require("./nurses.routes"));
const support_roles_routes_1 = __importDefault(require("./support-roles.routes"));
const assigned_areas_routes_1 = __importDefault(require("./assigned-areas.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/vehicles",
        route: vehicles_routes_1.default,
    },
    {
        path: "/operation-departments",
        route: operation_departments_routes_1.default,
    },
    {
        path: "/nurses",
        route: nurses_routes_1.default,
    },
    {
        path: "/support-roles",
        route: support_roles_routes_1.default,
    },
    {
        path: "/assigned-areas",
        route: assigned_areas_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map