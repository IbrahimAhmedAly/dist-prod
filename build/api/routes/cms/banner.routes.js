"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const banner_controller_1 = require("@/api/controllers/cms/banner.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const banner_validator_1 = require("@/api/validators/cms/banner.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(banner_controller_1.BannerController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(banner_validator_1.createBannerSchema), controller.createBanner);
router.put("/", (0, validateRequest_1.validateRequest)(banner_validator_1.updateBannerSchema), controller.updateBanner);
router.delete("/:id", controller.deleteBanner);
router.get("/", controller.getBanners);
router.get("/:id", controller.getBannerById);
exports.default = router;
//# sourceMappingURL=banner.routes.js.map