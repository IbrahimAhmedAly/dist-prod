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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let AuthRepository = class AuthRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("userOtp");
    }
    /**
     * Find a valid OTP by its hash
     */
    async findValidOtp(otp) {
        try {
            return await this.findOne({
                otp,
                isUsed: false,
                expiresAt: {
                    gt: new Date(),
                },
            });
        }
        catch (error) {
            this.handleError("findValidOtp", error);
        }
    }
    /**
     * Find a valid OTP by phone number
     */
    async findValidOtpByPhoneNumber(phoneNumber) {
        try {
            return await this.findOne({
                phoneNumber,
                isUsed: false,
                expiresAt: {
                    gt: new Date(),
                },
            });
        }
        catch (error) {
            this.handleError("findValidOtpByPhoneNumber", error);
        }
    }
    /**
     * Mark an OTP as used
     */
    async markOtpAsUsed(id) {
        try {
            return await this.update(id, {
                isUsed: true,
            });
        }
        catch (error) {
            this.handleError("markOtpAsUsed", error);
        }
    }
    /**
     * Delete expired OTPs
     */
    async deleteExpiredOtps() {
        try {
            const result = await this.model.deleteMany({
                where: {
                    expiresAt: {
                        lt: new Date(),
                    },
                },
            });
            return result.count;
        }
        catch (error) {
            this.handleError("deleteExpiredOtps", error);
        }
    }
    /**
     * Get all OTPs for a phone number
     */
    async getOtpsByPhoneNumber(phoneNumber) {
        try {
            return await this.findMany({ phoneNumber });
        }
        catch (error) {
            this.handleError("getOtpsByPhoneNumber", error);
        }
    }
    /**
     * Check if a phone number has already sent OTP requests
     */
    async hasExistingOtpRequests(phoneNumber) {
        try {
            return await this.exists({ phoneNumber });
        }
        catch (error) {
            this.handleError("hasExistingOtpRequests", error);
        }
    }
};
exports.AuthRepository = AuthRepository;
exports.AuthRepository = AuthRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], AuthRepository);
//# sourceMappingURL=auth.repository.js.map