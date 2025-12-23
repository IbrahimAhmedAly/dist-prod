"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leads_routes_1 = __importDefault(require("./leads.routes"));
const deal_routes_1 = __importDefault(require("./deal.routes"));
const crmcontacts_routes_1 = __importDefault(require("./crmcontacts.routes"));
const activities_routes_1 = __importDefault(require("./activities.routes"));
const campaigns_routes_1 = __importDefault(require("./campaigns.routes"));
const referrals_routes_1 = __importDefault(require("./referrals.routes"));
const email_campaigns_routes_1 = __importDefault(require("./email-campaigns.routes"));
const complaint_routes_1 = __importDefault(require("./complaint.routes"));
const leadsources_routes_1 = __importDefault(require("./leadsources.routes"));
const influencer_program_routes_1 = __importDefault(require("./influencer-program.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/leads",
        route: leads_routes_1.default,
    },
    {
        path: "/lead-sources",
        route: leadsources_routes_1.default,
    },
    {
        path: "/deals",
        route: deal_routes_1.default,
    },
    {
        path: "/crm-contacts",
        route: crmcontacts_routes_1.default,
    },
    {
        path: "/activities",
        route: activities_routes_1.default,
    },
    {
        path: "/campaigns",
        route: campaigns_routes_1.default,
    },
    {
        path: "/referrals",
        route: referrals_routes_1.default,
    },
    {
        path: "/email-campaigns",
        route: email_campaigns_routes_1.default,
    },
    {
        path: "/complaints",
        route: complaint_routes_1.default,
    },
    {
        path: "/influencer-program",
        route: influencer_program_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map