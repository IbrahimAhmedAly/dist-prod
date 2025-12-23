"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const about_controller_1 = require("@/api/controllers/cms/about.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const about_validator_1 = require("@/api/validators/cms/about.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(about_controller_1.AboutController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getAbout);
router.post("/", (0, validateRequest_1.validateRequest)(about_validator_1.aboutSchema), controller.saveOrUpdate);
exports.default = router;
//# sourceMappingURL=about.routes.js.map