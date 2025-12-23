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
exports.TeacherAuthService = void 0;
const tsyringe_1 = require("tsyringe");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const teacher_auth_repository_1 = require("@/infrastructure/database/repositories/teacher/teacher-auth.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const otp_1 = require("@/utils/helpers/otp");
let TeacherAuthService = class TeacherAuthService {
    constructor(teacherAuthRepository, tokenService) {
        this.teacherAuthRepository = teacherAuthRepository;
        this.tokenService = tokenService;
    }
    async login(input) {
        const { email, password } = input;
        // Find the teacher
        const teacher = await this.teacherAuthRepository.findTeacherByEmail(email);
        if (!teacher) {
            throw ApplicationError_1.ApplicationError.BadRequest("Invalid credentials");
        }
        // Check if the teacher is active
        if (!teacher.isActive) {
            throw ApplicationError_1.ApplicationError.BadRequest("Account is inactive");
        }
        // Ensure password exists before comparing
        if (!teacher.password) {
            throw ApplicationError_1.ApplicationError.BadRequest("Invalid credentials");
        }
        // Verify password
        const isPasswordValid = await bcryptjs_1.default.compare(password, teacher.password);
        if (!isPasswordValid) {
            throw ApplicationError_1.ApplicationError.BadRequest("Invalid credentials");
        }
        // Check if there's an existing OTP for this teacher (enforce cooldown)
        const existingOtp = await this.teacherAuthRepository.findValidOtpByTeacherId(teacher.id);
        if (existingOtp) {
            this.enforceOtpCooldown(existingOtp, otp_1.OTPService.DEFAULT_CONFIG.requestCooldownMinutes);
            // Mark existing OTP as used since we're generating a new one
            await this.teacherAuthRepository.markOtpAsUsed(existingOtp.id);
        }
        // Generate a temporary token for login verification
        const temporaryToken = this.tokenService.generateTemporaryToken({
            id: teacher.id,
            email: teacher.email,
            phoneNumber: teacher.phoneNumber,
        }, "teacher_login_verification", "5m");
        // Generate OTP
        const otp = await this.generateOTP(teacher.id);
        // Return temporary token and OTP
        return {
            temporaryToken,
            otp, // In production, return only the temporaryToken and send OTP via SMS
        };
    }
    async completeLogin(input) {
        const { temporaryToken, otp } = input;
        // Verify the temporary token
        const decoded = this.tokenService.verifyTemporaryToken(temporaryToken, "teacher_login_verification");
        // Get teacher data
        const teacher = await this.teacherAuthRepository.findTeacherById(decoded.userId);
        if (!teacher) {
            throw ApplicationError_1.ApplicationError.BadRequest("Teacher not found");
        }
        // Verify OTP
        const hashedOtp = await otp_1.OTPService.hashOTP(otp);
        const otpRecord = await this.teacherAuthRepository.findValidOtp(hashedOtp);
        if (!otpRecord) {
            throw ApplicationError_1.ApplicationError.BadRequest("Invalid OTP");
        }
        if (otpRecord.isUsed) {
            throw ApplicationError_1.ApplicationError.BadRequest("OTP already verified");
        }
        if (otpRecord.expiresAt < new Date()) {
            throw ApplicationError_1.ApplicationError.BadRequest("OTP expired");
        }
        // Verify that the OTP belongs to the correct teacher
        if (otpRecord.teacherId !== teacher.id) {
            throw ApplicationError_1.ApplicationError.BadRequest("Invalid OTP");
        }
        // Mark OTP as used
        await this.teacherAuthRepository.markOtpAsUsed(otpRecord.id);
        // Generate actual access and refresh tokens
        return this.tokenService.generateTokens({
            id: teacher.id,
            email: teacher.email,
            phoneNumber: teacher.phoneNumber,
        });
    }
    // ========== HELPER METHODS ==========
    async generateOTP(teacherId) {
        const { expiryMinutes } = otp_1.OTPService.DEFAULT_CONFIG;
        // Generate new OTP using the service
        const otp = otp_1.OTPService.generateOTP();
        // Set expiry date
        const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);
        // Create OTP record
        await this.teacherAuthRepository.createOtp({
            teacherId,
            otp: await otp_1.OTPService.hashOTP(otp),
            expiresAt,
            isUsed: false,
        });
        // TODO: Integrate with SMS service to send OTP
        console.log(`OTP for teacher ${teacherId}: ${otp}`);
        // Return the OTP in the response for development
        return otp;
    }
    enforceOtpCooldown(existingOtp, cooldownMinutes) {
        // Calculate elapsed time since last OTP was generated
        const timeElapsedMs = Date.now() - existingOtp.createdAt.getTime();
        const timeElapsedMinutes = timeElapsedMs / (60 * 1000);
        // If less than the cooldown period has passed
        if (timeElapsedMinutes < cooldownMinutes) {
            // Calculate remaining wait time in seconds
            const waitTimeSeconds = Math.ceil(cooldownMinutes * 60 - timeElapsedMs / 1000);
            // Throw error with message including wait time
            throw ApplicationError_1.ApplicationError.BadRequest(`Please wait ${waitTimeSeconds} seconds before requesting a new OTP`);
        }
        return;
    }
};
exports.TeacherAuthService = TeacherAuthService;
exports.TeacherAuthService = TeacherAuthService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("TeacherAuthRepository")),
    __param(1, (0, tsyringe_1.inject)("ITokenService")),
    __metadata("design:paramtypes", [teacher_auth_repository_1.TeacherAuthRepository, Object])
], TeacherAuthService);
//# sourceMappingURL=auth.service.js.map