"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const module_routes_1 = __importDefault(require("./module.routes"));
const role_routes_1 = __importDefault(require("./role.routes"));
const organization_routes_1 = __importDefault(require("./organization.routes"));
const work_shift_routes_1 = __importDefault(require("./work-shift.routes"));
const contract_type_routes_1 = __importDefault(require("./contract-type.routes"));
const job_title_routes_1 = __importDefault(require("./job-title.routes"));
const department_routes_1 = __importDefault(require("./department.routes"));
const employee_routes_1 = __importDefault(require("./employee.routes"));
const branch_routes_1 = __importDefault(require("./branch.routes"));
const hall_routes_1 = __importDefault(require("./hall.routes"));
const facility_routes_1 = __importDefault(require("./facility.routes"));
const admin_user_routes_1 = __importDefault(require("./admin-user.routes"));
const app_configuration_routes_1 = __importDefault(require("./app-configuration.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/auth",
        route: admin_user_routes_1.default,
    },
    {
        path: "/module",
        route: module_routes_1.default,
    },
    {
        path: "/role",
        route: role_routes_1.default,
    },
    {
        path: "/organization",
        route: organization_routes_1.default,
    },
    {
        path: "/work-shifts",
        route: work_shift_routes_1.default,
    },
    {
        path: "/contract-types",
        route: contract_type_routes_1.default,
    },
    {
        path: "/job-titles",
        route: job_title_routes_1.default,
    },
    {
        path: "/departments",
        route: department_routes_1.default,
    },
    {
        path: "/employees",
        route: employee_routes_1.default,
    },
    {
        path: "/branches",
        route: branch_routes_1.default,
    },
    {
        path: "/hall",
        route: hall_routes_1.default,
    },
    {
        path: "/facilities",
        route: facility_routes_1.default,
    },
    {
        path: "/app-configuration",
        route: app_configuration_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map