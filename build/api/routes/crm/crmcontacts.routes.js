"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const crmcontacts_controller_1 = require("@/api/controllers/crm/crmcontacts.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const crmcontacts_validation_1 = require("@/api/validators/crm/crmcontacts.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(crmcontacts_controller_1.ContactsController);
router.use(validateLanguage_1.validateLanguage);
// Contact CRUD routes
router.get("/", controller.getContacts);
router.get("/:id", controller.getContactById);
router.post("/", (0, validateRequest_1.validateRequest)(crmcontacts_validation_1.createContactSchema), controller.createContact);
router.put("/:id", (0, validateRequest_1.validateRequest)(crmcontacts_validation_1.updateContactSchema), controller.updateContact);
router.delete("/:id", controller.deleteContact);
exports.default = router;
//# sourceMappingURL=crmcontacts.routes.js.map