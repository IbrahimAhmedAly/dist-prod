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
exports.UserRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let UserRepository = class UserRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("user");
    }
    /**
     * Find a user by phone number
     */
    async findByPhoneNumber(phoneNumber) {
        try {
            return await this.findOne({ phoneNumber });
        }
        catch (error) {
            this.handleError("findByPhoneNumber", error);
        }
    }
    /**
     * Find a user by email
     */
    async findByEmail(email) {
        try {
            return await this.findOne({ email });
        }
        catch (error) {
            this.handleError("findByEmail", error);
        }
    }
    /**
     * Check if a user with the given phone number exists
     */
    async existsByPhoneNumber(phoneNumber) {
        try {
            return await this.exists({ phoneNumber });
        }
        catch (error) {
            this.handleError("existsByPhoneNumber", error);
        }
    }
    /**
     * Check if a user with the given email exists
     */
    async existsByEmail(email) {
        try {
            return await this.exists({ email });
        }
        catch (error) {
            this.handleError("existsByEmail", error);
        }
    }
    /**
     * Update user status
     */
    async updateStatus(id, status) {
        try {
            return await this.update(id, { status });
        }
        catch (error) {
            this.handleError("updateStatus", error);
        }
    }
    /**
     * Update user password
     */
    async updatePassword(id, password) {
        try {
            return await this.update(id, { password });
        }
        catch (error) {
            this.handleError("updatePassword", error);
        }
    }
    /**
     * Find users by status
     */
    async findByStatus(status) {
        try {
            return await this.findMany({ status });
        }
        catch (error) {
            this.handleError("findByStatus", error);
        }
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], UserRepository);
//# sourceMappingURL=userRepository.js.map