"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const request_controller_1 = require("@/api/controllers/cms/request.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const request_validator_1 = require("@/api/validators/cms/request.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(request_controller_1.RequestController);
router.use(validateLanguage_1.validateLanguage);
router.post("/", (0, validateRequest_1.validateRequest)(request_validator_1.createRequestSchema), controller.createRequest);
router.get("/", controller.getRequests);
router.delete("/:id", controller.deleteRequest);
router.patch("/:id/status", (0, validateRequest_1.validateRequest)(request_validator_1.updateRequestStatusSchema), controller.updateRequestStatus);
exports.default = router;
//# sourceMappingURL=request.routes.js.map