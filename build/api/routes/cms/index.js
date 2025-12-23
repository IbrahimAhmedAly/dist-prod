"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const banner_routes_1 = __importDefault(require("./banner.routes"));
const about_routes_1 = __importDefault(require("./about.routes"));
const gallery_routes_1 = __importDefault(require("./gallery.routes"));
const contact_routes_1 = __importDefault(require("./contact.routes"));
const social_routes_1 = __importDefault(require("./social.routes"));
const terms_conditions_routes_1 = __importDefault(require("./terms-conditions.routes"));
const privacy_policy_routes_1 = __importDefault(require("./privacy-policy.routes"));
const request_routes_1 = __importDefault(require("./request.routes"));
const blog_routes_1 = __importDefault(require("./blog.routes"));
const position_routes_1 = __importDefault(require("./position.routes"));
const job_application_routes_1 = __importDefault(require("./job-application.routes"));
const router = (0, express_1.Router)();
const defaultRoutes = [
    {
        path: "/banners",
        route: banner_routes_1.default,
    },
    {
        path: "/about-us",
        route: about_routes_1.default,
    },
    {
        path: "/gallery",
        route: gallery_routes_1.default,
    },
    {
        path: "/contact-us",
        route: contact_routes_1.default,
    },
    {
        path: "/social",
        route: social_routes_1.default,
    },
    {
        path: "/terms-conditions",
        route: terms_conditions_routes_1.default,
    },
    {
        path: "/privacy-policy",
        route: privacy_policy_routes_1.default,
    },
    {
        path: "/request",
        route: request_routes_1.default,
    },
    {
        path: "/blog",
        route: blog_routes_1.default,
    },
    {
        path: "/position",
        route: position_routes_1.default,
    },
    {
        path: "/job-application",
        route: job_application_routes_1.default,
    },
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map