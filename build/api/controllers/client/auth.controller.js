"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const tsyringe_1 = require("tsyringe");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const authMessages_1 = require("@/utils/i18n/client/authMessages");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
        /**
         * Handle user signup
         */
        this.signup = async (req, res) => {
            try {
                // Process signup
                const result = await this.authService.signup(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, result, authMessages_1.messages.auth.otp.success.sent, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to register", 500, undefined, error);
                }
            }
        };
        /**
         * Generate OTP for phone verification
         */
        this.generateOTP = async (req, res) => {
            try {
                const { phoneNumber } = req.body;
                const result = await this.authService.generateOTP({ phoneNumber });
                success_interceptor_1.SuccessInterceptor.send(res, result, authMessages_1.messages.auth.otp.success.sent, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to generate OTP", 500, undefined, error);
                }
            }
        };
        /**
         * Verify OTP for phone verification
         */
        this.verifyOTP = async (req, res) => {
            try {
                const { otp, phoneNumber } = req.body;
                const tokenResponse = await this.authService.verifyOTP({
                    otp,
                    phoneNumber,
                });
                success_interceptor_1.SuccessInterceptor.send(res, tokenResponse, authMessages_1.messages.auth.otp.success.verified, 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, authMessages_1.messages.auth.otp.errors.generalError, 500, undefined, error);
                }
            }
        };
        /**
         * First step of login - validate credentials and generate OTP
         */
        this.login = async (req, res) => {
            try {
                const result = await this.authService.login(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, result, authMessages_1.messages.auth.otp.success.sent, 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to login", 500, undefined, error);
                }
            }
        };
        /**
         * Complete login by verifying OTP
         */
        this.completeLogin = async (req, res) => {
            try {
                const tokenResponse = await this.authService.completeLogin(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, tokenResponse, authMessages_1.messages.auth.success.loggedIn, 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to complete login", 500, undefined, error);
                }
            }
        };
        /**
         * Handle forgot password request
         */
        this.forgotPassword = async (req, res) => {
            try {
                const result = await this.authService.forgotPassword(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, result, authMessages_1.messages.auth.otp.success.sent, 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to process forgot password request", 500, undefined, error);
                }
            }
        };
        /**
         * Verify password reset OTP
         */
        this.verifyPasswordResetOtp = async (req, res) => {
            try {
                const result = await this.authService.verifyPasswordResetOtp(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, result, authMessages_1.messages.auth.otp.success.verified, 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, authMessages_1.messages.auth.otp.errors.generalError, 500, undefined, error);
                }
            }
        };
        /**
         * Reset password with token
         */
        this.resetPassword = async (req, res) => {
            try {
                const result = await this.authService.resetPassword(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, result, authMessages_1.messages.auth.success.passwordReset, 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to reset password", 500, undefined, error);
                }
            }
        };
    }
};
exports.AuthController = AuthController;
exports.AuthController = AuthController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IAuthService")),
    __metadata("design:paramtypes", [Object])
], AuthController);
//# sourceMappingURL=auth.controller.js.map