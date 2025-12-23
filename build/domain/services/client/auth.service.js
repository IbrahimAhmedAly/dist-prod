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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const tsyringe_1 = require("tsyringe");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const auth_repository_1 = require("@/infrastructure/database/repositories/client/auth.repository");
const userRepository_1 = require("@/infrastructure/database/repositories/client/userRepository");
const password_reset_repository_1 = require("@/infrastructure/database/repositories/client/password-reset.repository");
const email_service_1 = require("@/domain/services/common/email.service");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const otp_1 = require("@/utils/helpers/otp");
const authMessages_1 = require("@/utils/i18n/client/authMessages");
const commonMessages_1 = require("@/utils/i18n/common/commonMessages");
const user_status_validator_1 = require("@/domain/validators/client/user-status.validator");
const language_code_enum_1 = require("@/domain/enums/language-code.enum");
const user_status_enum_1 = require("@/domain/enums/user-status.enum");
const app_1 = require("@/config/app");
let AuthService = class AuthService {
    constructor(authRepository, userRepository, passwordResetRepository, tokenService, emailService) {
        this.authRepository = authRepository;
        this.userRepository = userRepository;
        this.passwordResetRepository = passwordResetRepository;
        this.tokenService = tokenService;
        this.emailService = emailService;
    }
    // ========== USER REGISTRATION AND LOGIN ==========
    async signup(input) {
        const { phoneNumber, email, password, confirmPassword, userType, platform, } = input;
        // Check if user already exists with this phone number
        const existingUserByPhone = await this.userRepository.findByPhoneNumber(phoneNumber);
        // If user exists but is in PENDING status, allow them to request a new OTP
        if (existingUserByPhone) {
            if (existingUserByPhone.status === user_status_enum_1.UserStatus.PENDING) {
                // Check for existing OTP cooldown
                const existingOtp = await this.authRepository.findValidOtpByPhoneNumber(phoneNumber);
                if (existingOtp) {
                    // Enforce cooldown if an unexpired OTP exists
                    this.enforceOtpCooldown(existingOtp, otp_1.OTPService.DEFAULT_CONFIG.requestCooldownMinutes);
                    // Mark existing OTP as used since we're generating a new one
                    await this.authRepository.markOtpAsUsed(existingOtp.id);
                }
                // Generate a new OTP for the pending user
                return this.generateOTP({ phoneNumber });
            }
            else {
                // If user exists and is not in PENDING status, throw conflict error
                throw ApplicationError_1.ApplicationError.Conflict(authMessages_1.messages.auth.errors.phoneNumberExists);
            }
        }
        // Check if email is provided and already exists
        if (email) {
            const existingUserByEmail = await this.userRepository.findByEmail(email);
            if (existingUserByEmail) {
                throw ApplicationError_1.ApplicationError.Conflict(authMessages_1.messages.auth.errors.emailExists);
            }
        }
        // Hash the password
        const hashedPassword = await bcryptjs_1.default.hash(password, 12);
        // Create a new user with PENDING status
        await this.userRepository.create({
            phoneNumber,
            email,
            password: hashedPassword,
            userType,
            platform,
            status: user_status_enum_1.UserStatus.PENDING,
            language: language_code_enum_1.LanguageCode.EN, // Default language
            isActive: true,
        });
        // Generate and send OTP
        return this.generateOTP({ phoneNumber });
    }
    async generateOTP(input) {
        const { phoneNumber } = input;
        const { expiryMinutes, requestCooldownMinutes } = otp_1.OTPService.DEFAULT_CONFIG;
        // Check if user exists
        const existingUser = await this.userRepository.findByPhoneNumber(phoneNumber);
        // Check if user exists and has a status that shouldn't get OTP
        user_status_validator_1.UserStatusUtils.validateUserCanGenerateOtp(existingUser);
        // Check for existing valid OTP
        const existingOtp = await this.authRepository.findValidOtpByPhoneNumber(phoneNumber);
        if (existingOtp) {
            this.enforceOtpCooldown(existingOtp, requestCooldownMinutes);
            await this.authRepository.markOtpAsUsed(existingOtp.id);
        }
        // Generate new OTP using the service
        const otp = otp_1.OTPService.generateOTP();
        // Set expiry date
        const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);
        // Create OTP record
        await this.authRepository.create({
            phoneNumber,
            otp: await otp_1.OTPService.hashOTP(otp),
            expiresAt,
            isUsed: false,
        });
        // TODO: Integrate with SMS service to send OTP
        console.log(`OTP for ${phoneNumber}: ${otp}`);
        // Return the OTP in the response for development
        return { otp };
    }
    async verifyOTP(input) {
        const { otp, phoneNumber } = input;
        // Find user by phone number
        const user = await this.userRepository.findByPhoneNumber(phoneNumber);
        if (!user) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        const hashedOtp = await otp_1.OTPService.hashOTP(otp);
        const otpRecord = await this.authRepository.findValidOtp(hashedOtp);
        if (!otpRecord) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        if (otpRecord.isUsed) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.alreadyVerified);
        }
        if (otpRecord.expiresAt < new Date()) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.expired);
        }
        // Verify that the OTP belongs to the correct phone number
        if (otpRecord.phoneNumber !== phoneNumber) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        await this.authRepository.markOtpAsUsed(otpRecord.id);
        // If user was in PENDING status, update to ACTIVE
        if (user.status === user_status_enum_1.UserStatus.PENDING) {
            await this.userRepository.updateStatus(user.id, user_status_enum_1.UserStatus.ACTIVE);
            // Update the user object with the new status for token generation
            user.status = user_status_enum_1.UserStatus.ACTIVE;
        }
        return this.tokenService.generateTokens(user);
    }
    async login(input) {
        const { phoneNumber, password } = input;
        // Find the user
        const user = await this.userRepository.findByPhoneNumber(phoneNumber);
        if (!user) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.invalidCredentials);
        }
        // Check if the user is allowed to login
        user_status_validator_1.UserStatusUtils.validateUserCanLogin(user);
        // Ensure password exists before comparing
        if (!user.password) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.invalidCredentials);
        }
        // Verify password
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.invalidCredentials);
        }
        // Check if there's an existing OTP for this phone number (enforce cooldown)
        const existingOtp = await this.authRepository.findValidOtpByPhoneNumber(phoneNumber);
        if (existingOtp) {
            this.enforceOtpCooldown(existingOtp, otp_1.OTPService.DEFAULT_CONFIG.requestCooldownMinutes);
            // Mark existing OTP as used since we're generating a new one
            await this.authRepository.markOtpAsUsed(existingOtp.id);
        }
        // Generate a temporary token for login verification
        const temporaryToken = this.tokenService.generateTemporaryToken(user, "login_verification", "5m");
        // Generate OTP
        const { otp } = await this.generateOTP({ phoneNumber });
        // Return temporary token and OTP
        return {
            temporaryToken,
            userType: user.userType,
            otp, // In production, return only the temporaryToken and send OTP via SMS
        };
    }
    async completeLogin(input) {
        const { temporaryToken, otp } = input;
        // Verify the temporary token
        const decoded = this.tokenService.verifyTemporaryToken(temporaryToken, "login_verification");
        // Get user data
        const user = await this.userRepository.findById(decoded.userId);
        if (!user) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.userNotFound);
        }
        // Verify user phone matches token
        if (user.phoneNumber !== decoded.phoneNumber) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.tokenUserMismatch);
        }
        // Verify OTP
        const hashedOtp = await otp_1.OTPService.hashOTP(otp);
        const otpRecord = await this.authRepository.findValidOtp(hashedOtp);
        if (!otpRecord) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        if (otpRecord.isUsed) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.alreadyVerified);
        }
        if (otpRecord.expiresAt < new Date()) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.expired);
        }
        // Verify that the OTP belongs to the correct phone number
        if (otpRecord.phoneNumber !== user.phoneNumber) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        // Mark OTP as used
        await this.authRepository.markOtpAsUsed(otpRecord.id);
        // Generate actual access and refresh tokens
        return this.tokenService.generateTokens(user);
    }
    // ========== PASSWORD RESET ==========
    async forgotPassword(input) {
        const { email } = input;
        const { expiryMinutes, requestCooldownMinutes } = otp_1.OTPService.DEFAULT_CONFIG;
        // Check if user exists with this email
        const existingUser = await this.userRepository.findByEmail(email);
        if (!existingUser) {
            // For security reasons, don't reveal if the email exists or not
            // Return a success message anyway
            return {
                temporaryToken: "dummy-token",
                otp: "0000", // Dummy OTP
                message: "If your email is registered with us, you will receive a reset code.",
            };
        }
        // Check if user is active
        if (existingUser.status !== user_status_enum_1.UserStatus.ACTIVE || !existingUser.isActive) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.accountInactive);
        }
        // Check for existing valid OTP
        const existingOtp = await this.passwordResetRepository.findValidOtpByEmail(email);
        if (existingOtp) {
            this.enforceOtpCooldown(existingOtp, requestCooldownMinutes);
            await this.passwordResetRepository.markOtpAsUsed(existingOtp.id);
        }
        // Generate new OTP
        const otp = otp_1.OTPService.generateOTP();
        // Set expiry date
        const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);
        // Generate a temporary token with email info
        const temporaryToken = this.tokenService.generateTemporaryToken(existingUser, "password_reset_request", "15m");
        // Create OTP record
        await this.passwordResetRepository.create({
            email,
            otp: await otp_1.OTPService.hashOTP(otp),
            expiresAt,
            isUsed: false,
        });
        try {
            // Send OTP via email
            await this.emailService.sendPasswordResetOTP(email, otp);
            console.log("Password reset OTP sent to email:", email);
        }
        catch (error) {
            console.error("Failed to send password reset OTP to email:", email);
            // Don't throw error to avoid revealing email existence
            // But log it for debugging
        }
        // For development, return the OTP directly
        // In production, this should not be included in the response
        const includeOtp = app_1.config.isDevelopment || app_1.config.isTest;
        return {
            temporaryToken,
            otp: includeOtp ? otp : "****", // Mask OTP in production
            message: "Password reset code sent successfully",
        };
    }
    async verifyPasswordResetOtp(input) {
        const { temporaryToken, otp } = input;
        // Verify the temporary token
        const decoded = this.tokenService.verifyTemporaryToken(temporaryToken, "password_reset_request");
        // Get user data
        const user = await this.userRepository.findById(decoded.userId);
        if (!user) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.userNotFound);
        }
        // Extract email from user
        const email = user.email;
        if (!email) {
            throw ApplicationError_1.ApplicationError.BadRequest("User email not found");
        }
        const hashedOtp = await otp_1.OTPService.hashOTP(otp);
        const otpRecord = await this.passwordResetRepository.findValidOtp(hashedOtp);
        if (!otpRecord) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        if (otpRecord.isUsed) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.alreadyVerified);
        }
        if (otpRecord.expiresAt < new Date()) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.expired);
        }
        // Verify that the OTP belongs to the correct email
        if (otpRecord.email !== email) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.invalid);
        }
        // Mark OTP as used
        await this.passwordResetRepository.markOtpAsUsed(otpRecord.id);
        // Generate a reset token valid for 15 minutes
        const resetToken = this.tokenService.generateTemporaryToken(user, "password_reset", "15m");
        return {
            resetToken,
            message: "Password reset code verified successfully",
        };
    }
    async resetPassword(input) {
        const { resetToken, password } = input;
        // Verify the reset token
        const decoded = this.tokenService.verifyTemporaryToken(resetToken, "password_reset");
        // Get user data
        const user = await this.userRepository.findById(decoded.userId);
        if (!user) {
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.errors.userNotFound);
        }
        // Hash the new password
        const hashedPassword = await bcryptjs_1.default.hash(password, 12);
        // Update the user's password
        await this.userRepository.updatePassword(user.id, hashedPassword);
        // Send password changed notification
        if (user.email) {
            try {
                await this.emailService.sendEmail({
                    to: user.email,
                    subject: "Your Password Has Been Reset",
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #333;">Password Reset Successful</h2>
              <p>Your password has been successfully reset.</p>
              <p>If you did not request this change, please contact our support team immediately.</p>
              <hr style="border: 1px solid #eee; margin: 20px 0;">
              <p style="font-size: 12px; color: #777;">This is an automated message, please do not reply.</p>
            </div>
          `,
                });
            }
            catch (error) {
                // Log but don't throw error
                console.log(`Failed to send password reset confirmation to ${user.email}:`, error);
            }
        }
        return {
            success: true,
            message: "Password has been reset successfully",
        };
    }
    // ========== HELPER METHODS ==========
    enforceOtpCooldown(existingOtp, cooldownMinutes) {
        // Calculate elapsed time since last OTP was generated
        const timeElapsedMs = Date.now() - existingOtp.createdAt.getTime();
        const timeElapsedMinutes = timeElapsedMs / (60 * 1000);
        // If less than the cooldown period has passed
        if (timeElapsedMinutes < cooldownMinutes) {
            // Calculate remaining wait time in seconds
            const waitTimeSeconds = Math.ceil(cooldownMinutes * 60 - timeElapsedMs / 1000);
            // Throw error with localized message including wait time
            throw ApplicationError_1.ApplicationError.BadRequest(authMessages_1.messages.auth.otp.errors.tooManyRequests({
                seconds: waitTimeSeconds,
                minutes: Math.ceil(waitTimeSeconds / 60),
            }));
        }
        return;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("AuthRepository")),
    __param(1, (0, tsyringe_1.inject)("UserRepository")),
    __param(2, (0, tsyringe_1.inject)("PasswordResetRepository")),
    __param(3, (0, tsyringe_1.inject)("ITokenService")),
    __param(4, (0, tsyringe_1.inject)(email_service_1.EmailService)),
    __metadata("design:paramtypes", [auth_repository_1.AuthRepository,
        userRepository_1.UserRepository,
        password_reset_repository_1.PasswordResetRepository, Object, email_service_1.EmailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map