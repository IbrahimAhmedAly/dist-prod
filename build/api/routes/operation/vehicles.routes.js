"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const vehicles_controller_1 = require("@/api/controllers/operation/vehicles.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const vehicles_validation_1 = require("@/api/validators/operation/vehicles.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(vehicles_controller_1.VehiclesController);
router.use(validateLanguage_1.validateLanguage);
// Vehicle CRUD routes
router.get("/", controller.getVehicles);
router.get("/:id", controller.getVehicleById);
router.post("/", (0, validateRequest_1.validateRequest)(vehicles_validation_1.createVehicleSchema), controller.createVehicle);
router.put("/:id", (0, validateRequest_1.validateRequest)(vehicles_validation_1.updateVehicleSchema), controller.updateVehicle);
router.delete("/:id", controller.deleteVehicle);
exports.default = router;
//# sourceMappingURL=vehicles.routes.js.map