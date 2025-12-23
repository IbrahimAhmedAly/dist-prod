"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const contact_controller_1 = require("@/api/controllers/cms/contact.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const contact_validator_1 = require("@/api/validators/cms/contact.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(contact_controller_1.ContactController);
router.use(validateLanguage_1.validateLanguage);
router.get("/", controller.getContact);
router.post("/", (0, validateRequest_1.validateRequest)(contact_validator_1.contactSchema), controller.saveOrUpdate);
exports.default = router;
//# sourceMappingURL=contact.routes.js.map