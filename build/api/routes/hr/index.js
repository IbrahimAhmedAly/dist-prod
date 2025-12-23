"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const salary_routes_1 = __importDefault(require("./salary.routes"));
const allowance_setting_routes_1 = __importDefault(require("./allowance-setting.routes"));
const allowance_routes_1 = __importDefault(require("./allowance.routes"));
const allowance_leave_rules_routes_1 = __importDefault(require("./allowance-leave-rules.routes"));
const penalty_settings_routes_1 = __importDefault(require("./penalty-settings.routes"));
const vacation_routes_1 = __importDefault(require("./vacation.routes"));
const loans_routes_1 = __importDefault(require("./loans.routes"));
const attendance_routes_1 = __importDefault(require("./attendance.routes"));
const salary_settings_routes_1 = __importDefault(require("./salary-settings.routes"));
const employee_terminate_routes_1 = __importDefault(require("./employee-terminate.routes"));
const fingerprint_exclusion_routes_1 = __importDefault(require("./fingerprint-exclusion.routes"));
const fingerprint_settings_routes_1 = __importDefault(require("./fingerprint-settings.routes"));
const fingerprint_attendance_routes_1 = __importDefault(require("./fingerprint-attendance.routes"));
const indicator_routes_1 = __importDefault(require("./indicator.routes"));
const appraisal_routes_1 = __importDefault(require("./appraisal.routes"));
const goal_type_routes_1 = __importDefault(require("./goal-type.routes"));
const goal_routes_1 = __importDefault(require("./goal.routes"));
const custody_type_routes_1 = __importDefault(require("./custody-type.routes"));
const custody_routes_1 = __importDefault(require("./custody.routes"));
const custody_handover_routes_1 = __importDefault(require("./custody-handover.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/salary",
        route: salary_routes_1.default,
    },
    {
        path: "/allowance-setting",
        route: allowance_setting_routes_1.default,
    },
    {
        path: "/allowance",
        route: allowance_routes_1.default,
    },
    {
        path: "/allowance-leave-rules",
        route: allowance_leave_rules_routes_1.default,
    },
    {
        path: "/penalty-settings",
        route: penalty_settings_routes_1.default,
    },
    {
        path: "/vacation",
        route: vacation_routes_1.default,
    },
    {
        path: "/loan",
        route: loans_routes_1.default,
    },
    {
        path: "/attendance",
        route: attendance_routes_1.default,
    },
    {
        path: "/salary-settings",
        route: salary_settings_routes_1.default,
    },
    {
        path: "/employee-terminate",
        route: employee_terminate_routes_1.default,
    },
    {
        path: "/fingerprint-exclusions",
        route: fingerprint_exclusion_routes_1.default,
    },
    {
        path: "/fingerprint-settings",
        route: fingerprint_settings_routes_1.default,
    },
    {
        path: "/fingerprint-attendance",
        route: fingerprint_attendance_routes_1.default,
    },
    {
        path: "/kpi-performance/indicator",
        route: indicator_routes_1.default,
    },
    {
        path: "/kpi-performance/appraisals",
        route: appraisal_routes_1.default,
    },
    {
        path: "/kpi-performance/appraisals",
        route: appraisal_routes_1.default,
    },
    {
        path: "/kpi-performance/goal-type",
        route: goal_type_routes_1.default,
    },
    {
        path: "/kpi-performance/goal-tracking",
        route: goal_routes_1.default,
    },
    // Custody
    {
        path: "/custody-type",
        route: custody_type_routes_1.default,
    },
    {
        path: "/custody",
        route: custody_routes_1.default,
    },
    {
        path: "/custody-handover",
        route: custody_handover_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map