"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const position_controller_1 = require("@/api/controllers/cms/position.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const position_validator_1 = require("@/api/validators/cms/position.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(position_controller_1.PositionController);
router.post("/", (0, validateRequest_1.validateRequest)(position_validator_1.createPositionSchema), controller.createPosition);
router.put("/:id", (0, validateRequest_1.validateRequest)(position_validator_1.updatePositionSchema), controller.updatePosition);
router.delete("/:id", controller.deletePosition);
router.get("/", controller.getPositions);
router.get("/:id", controller.getPositionById);
exports.default = router;
//# sourceMappingURL=position.routes.js.map