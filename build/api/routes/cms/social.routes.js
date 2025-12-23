"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const social_controller_1 = require("@/api/controllers/cms/social.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const social_validator_1 = require("@/api/validators/cms/social.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(social_controller_1.SocialController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getSocial);
router.post("/", (0, validateRequest_1.validateRequest)(social_validator_1.socialSchema), controller.saveOrUpdate);
exports.default = router;
//# sourceMappingURL=social.routes.js.map