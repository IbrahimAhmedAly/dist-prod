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
exports.PasswordResetRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let PasswordResetRepository = class PasswordResetRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("passwordReset");
    }
    /**
     * Find a valid OTP by email
     */
    async findValidOtpByEmail(email) {
        try {
            return await this.findOne({
                email,
                isUsed: false,
                expiresAt: {
                    gt: new Date(),
                },
            });
        }
        catch (error) {
            this.handleError("findValidOtpByEmail", error);
        }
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
};
exports.PasswordResetRepository = PasswordResetRepository;
exports.PasswordResetRepository = PasswordResetRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], PasswordResetRepository);
//# sourceMappingURL=password-reset.repository.js.map