"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const gallery_controller_1 = require("@/api/controllers/cms/gallery.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const gallery_validator_1 = require("@/api/validators/cms/gallery.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(gallery_controller_1.GalleryController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(gallery_validator_1.createGallerySchema), controller.createGallery);
router.put("/:id", (0, validateRequest_1.validateRequest)(gallery_validator_1.updateGallerySchema), controller.updateGallery);
router.delete("/:id", controller.deleteGallery);
router.get("/", controller.getGalleries);
router.get("/:id", controller.getGalleryById);
exports.default = router;
//# sourceMappingURL=gallery.routes.js.map