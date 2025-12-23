"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const subject_routes_1 = __importDefault(require("./subject.routes"));
const program_routes_1 = __importDefault(require("./program.routes"));
const entertainment_subject_routes_1 = __importDefault(require("./entertainment-subject.routes"));
const entertainment_category_routes_1 = __importDefault(require("./entertainment-category.routes"));
const entertainment_program_routes_1 = __importDefault(require("./entertainment-program.routes"));
const group_settings_routes_1 = __importDefault(require("./group-settings.routes"));
const supervisor_type_routes_1 = __importDefault(require("./supervisor-type.routes"));
const supervisor_routes_1 = __importDefault(require("./supervisor.routes"));
const program_card_routes_1 = __importDefault(require("./program-card.routes"));
const age_groups_routes_1 = __importDefault(require("./age-groups.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/subject",
        route: subject_routes_1.default,
    },
    {
        path: "/education",
        route: program_routes_1.default,
    },
    {
        path: "/entertainment-subjects",
        route: entertainment_subject_routes_1.default,
    },
    {
        path: "/entertainment-category",
        route: entertainment_category_routes_1.default,
    },
    {
        path: "/entertainment",
        route: entertainment_program_routes_1.default,
    },
    {
        path: "/group-setting",
        route: group_settings_routes_1.default,
    },
    {
        path: "/supervisor-type",
        route: supervisor_type_routes_1.default,
    },
    {
        path: "/supervisor",
        route: supervisor_routes_1.default,
    },
    {
        path: "/program-card",
        route: program_card_routes_1.default,
    },
    {
        path: "/age-groups",
        route: age_groups_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map