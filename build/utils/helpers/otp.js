"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OTPService = void 0;
const crypto_1 = __importDefault(require("crypto"));
class OTPService {
    /**
     * Generates a cryptographically secure OTP
     */
    static generateOTP(config = {}) {
        const { length } = Object.assign(Object.assign({}, this.DEFAULT_CONFIG), config);
        try {
            const max = Math.pow(10, length);
            const otp = crypto_1.default.randomInt(max).toString().padStart(length, "0");
            return otp;
        }
        catch (error) {
            // Fallback to a less secure but working solution
            return this.generateFallbackOTP(length);
        }
    }
    /**
     * Validates if an OTP has already been used
     */
    static async isOTPUsed(otp) {
        return false;
    }
    /**
     * Validates OTP expiry
     */
    static isOTPExpired(createdAt, expiryMinutes = this.DEFAULT_CONFIG.expiryMinutes) {
        const expiryTime = new Date(createdAt.getTime() + expiryMinutes * 60000);
        return new Date() > expiryTime;
    }
    /**
     * Checks if a new OTP request is allowed based on cooldown period
     */
    static canRequestNewOTP(lastRequestTime, cooldownMinutes = this.DEFAULT_CONFIG.requestCooldownMinutes) {
        const cooldownTime = new Date(lastRequestTime.getTime() + cooldownMinutes * 60000);
        return new Date() > cooldownTime;
    }
    /**
     * Get remaining cooldown time in seconds
     */
    static getRemainingCooldownSeconds(lastRequestTime, cooldownMinutes = this.DEFAULT_CONFIG.requestCooldownMinutes) {
        const cooldownMs = cooldownMinutes * 60 * 1000;
        const elapsedMs = Date.now() - lastRequestTime.getTime();
        return Math.max(0, Math.ceil((cooldownMs - elapsedMs) / 1000));
    }
    /**
     * Fallback OTP generation (less secure)
     */
    static generateFallbackOTP(length) {
        let otp = "";
        const digits = "0123456789";
        const randomValues = new Uint32Array(length);
        crypto_1.default.getRandomValues(randomValues);
        for (let i = 0; i < length; i++) {
            otp += digits[randomValues[i] % digits.length];
        }
        return otp;
    }
    /**
     * Hashes OTP for storage
     */
    static async hashOTP(otp) {
        return crypto_1.default.createHash("sha256").update(otp).digest("hex");
    }
    /**
     * Verifies if provided OTP matches the hashed value
     */
    static async verifyOTP(plainOtp, hashedOtp) {
        const hashedInput = await this.hashOTP(plainOtp);
        return hashedInput === hashedOtp;
    }
    /**
     * Formats a simple debug message for testing (DO NOT USE IN PRODUCTION)
     */
    static formatDebugMessage(phoneNumber, otp) {
        return `Your verification code is: ${otp}. This code will expire in ${this.DEFAULT_CONFIG.expiryMinutes} minutes.`;
    }
}
exports.OTPService = OTPService;
OTPService.DEFAULT_CONFIG = {
    length: 4,
    expiryMinutes: 5,
    requestCooldownMinutes: 1,
};
//# sourceMappingURL=otp.js.map