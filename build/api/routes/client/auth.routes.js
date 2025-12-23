"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tsyringe_1 = require("tsyringe");
const auth_controller_1 = require("@/api/controllers/client/auth.controller");
const validateRequest_1 = require("@/api/middlewares/validateRequest");
const validateLanguage_1 = require("@/api/middlewares/validateLanguage");
const auth_validator_1 = require("@/api/validators/client/auth.validator");
const router = (0, express_1.Router)();
const controller = tsyringe_1.container.resolve(auth_controller_1.AuthController);
// Apply language validation middleware
router.use(validateLanguage_1.validateLanguage);
/**
 * @route   POST /api/auth/signup
 * @desc    Register a new user and send OTP
 * @access  Public
 */
router.post("/signup", (0, validateRequest_1.validateRequest)(auth_validator_1.signupSchema), controller.signup);
/**
 * @route   POST /api/auth/otp/generate
 * @desc    Generate OTP for a phone number
 * @access  Public
 */
router.post("/otp/generate", (0, validateRequest_1.validateRequest)(auth_validator_1.generateOtpSchema), controller.generateOTP);
/**
 * @route   POST /api/auth/otp/verify
 * @desc    Verify OTP and return tokens
 * @access  Public
 */
router.post("/otp/verify", (0, validateRequest_1.validateRequest)(auth_validator_1.verifyOtpSchema), controller.verifyOTP);
/**
 * @route   POST /api/auth/login
 * @desc    Login with phone and password, receive OTP
 * @access  Public
 */
router.post("/login", (0, validateRequest_1.validateRequest)(auth_validator_1.loginSchema), controller.login);
/**
 * @route   POST /api/auth/login/verify
 * @desc    Complete login with temporary token and OTP
 * @access  Public
 */
router.post("/login/verify", (0, validateRequest_1.validateRequest)(auth_validator_1.completeLoginSchema), controller.completeLogin);
/**
 * @route   POST /api/auth/forgot-password
 * @desc    Request password reset and receive OTP
 * @access  Public
 */
router.post("/forgot-password", (0, validateRequest_1.validateRequest)(auth_validator_1.forgotPasswordSchema), controller.forgotPassword);
/**
 * @route   POST /api/auth/verify-reset-otp
 * @desc    Verify password reset OTP and receive reset token
 * @access  Public
 */
router.post("/verify-reset-otp", (0, validateRequest_1.validateRequest)(auth_validator_1.verifyPasswordResetOtpSchema), controller.verifyPasswordResetOtp);
/**
 * @route   POST /api/auth/reset-password
 * @desc    Reset password with token
 * @access  Public
 */
router.post("/reset-password", (0, validateRequest_1.validateRequest)(auth_validator_1.resetPasswordSchema), controller.resetPassword);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map