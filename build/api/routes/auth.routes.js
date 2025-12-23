"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const auth_controller_1 = require("@/api/controllers/auth.controller");
const router = (0, express_1.Router)();
const authController = tsyringe_1.container.resolve(auth_controller_1.AuthController);
router.post("/login", authController.login);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map