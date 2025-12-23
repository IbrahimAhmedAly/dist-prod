"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const facility_controller_1 = require("@/api/controllers/admin/facility.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const facility_validation_1 = require("@/api/validators/admin/facility.validation");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(facility_controller_1.FacilityController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(facility_validation_1.createFacilitySchema), controller.createFacility);
router.put("/:id", (0, validateRequest_1.validateRequest)(facility_validation_1.updateFacilitySchema), controller.updateFacility);
router.delete("/:id", controller.deleteFacility);
router.get("/", controller.getFacilities);
router.get("/:id", controller.getFacilityById);
exports.default = router;
//# sourceMappingURL=facility.routes.js.map