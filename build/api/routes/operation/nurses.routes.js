"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const nurses_controller_1 = require("@/api/controllers/operation/nurses.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const nurses_validation_1 = require("@/api/validators/operation/nurses.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(nurses_controller_1.NursesController);
router.use(validateLanguage_1.validateLanguage);
// Nurse CRUD routes
router.get("/", controller.getNurses);
router.get("/:id", controller.getNurseById);
router.post("/", (0, validateRequest_1.validateRequest)(nurses_validation_1.createNurseSchema), controller.createNurse);
router.put("/:id", (0, validateRequest_1.validateRequest)(nurses_validation_1.updateNurseSchema), controller.updateNurse);
router.delete("/:id", controller.deleteNurse);
exports.default = router;
//# sourceMappingURL=nurses.routes.js.map