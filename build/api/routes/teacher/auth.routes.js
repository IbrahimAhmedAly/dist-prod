"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const auth_controller_1 = require("@/api/controllers/teacher/auth.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const auth_validator_1 = require("@/api/validators/teacher/auth.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(auth_controller_1.TeacherAuthController);
/**
 * @route   POST /api/v1/teacher/auth/login
 * @desc    Login with email and password, receive OTP
 * @access  Public
 */
router.post("/login", (0, validateRequest_1.validateRequest)(auth_validator_1.loginSchema), controller.login);
/**
 * @route   POST /api/v1/teacher/auth/login/verify
 * @desc    Complete login with temporary token and OTP
 * @access  Public
 */
router.post("/login/verify", (0, validateRequest_1.validateRequest)(auth_validator_1.completeLoginSchema), controller.completeLogin);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map