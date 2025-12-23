"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const hall_controller_1 = require("@/api/controllers/admin/hall.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const hall_validator_1 = require("@/api/validators/admin/hall.validator");
const router = (0, express_1.Router)();
router.use(validateLanguage_1.validateLanguage);
const controller = tsyringe_1.container.resolve(hall_controller_1.HallController);
router.post("/", (0, validateRequest_1.validateRequest)(hall_validator_1.createHallSchema), controller.createHall);
router.put("/:id", (0, validateRequest_1.validateRequest)(hall_validator_1.updateHallSchema), controller.updateHall);
router.delete("/:id", controller.deleteHall);
router.get("/", controller.getHalls);
router.get("/:id", controller.getHallById);
router.get("/select/list", (0, validateRequest_1.validateRequest)(hall_validator_1.hallsByProgramTypeSchema, "query"), controller.getHallsByProgramType);
exports.default = router;
//# sourceMappingURL=hall.routes.js.map