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
exports.TokenService = void 0;
const tsyringe_1 = require("tsyringe");
const jsonwebtoken_1 = require("jsonwebtoken");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const commonMessages_1 = require("@/utils/i18n/common/commonMessages");
const token_enum_1 = require("@/domain/enums/token.enum");
const app_1 = require("@/config/app");
let TokenService = class TokenService {
    constructor() { }
    generateTokens(user) {
        const accessToken = this.generateAccessToken(user);
        const refreshToken = this.generateRefreshToken(user);
        const expiresIn = this.getTokenTimeToExpiry(accessToken);
        return {
            accessToken,
            refreshToken,
            expiresIn,
            tokenType: "Bearer",
        };
    }
    generateAccessToken(user) {
        const payload = {
            userId: user.id,
            phoneNumber: user.phoneNumber,
            email: user.email,
            type: token_enum_1.TokenType.ACCESS,
        };
        const options = {
            expiresIn: app_1.config.jwt.accessTokenExpiry,
        };
        return (0, jsonwebtoken_1.sign)(payload, app_1.config.jwt.secret, options);
    }
    generateRefreshToken(user) {
        const payload = {
            userId: user.id,
            type: token_enum_1.TokenType.REFRESH,
        };
        const options = {
            expiresIn: app_1.config.jwt.refreshTokenExpiry,
        };
        return (0, jsonwebtoken_1.sign)(payload, app_1.config.jwt.refreshSecret || app_1.config.jwt.secret, options);
    }
    // Generate temporary token for authentication processes
    generateTemporaryToken(user, purpose, expiresIn = "5m") {
        const payload = {
            userId: user.id,
            phoneNumber: user.phoneNumber,
            type: "PRE_AUTH",
            purpose: purpose,
        };
        const options = {
            expiresIn: expiresIn,
        };
        return (0, jsonwebtoken_1.sign)(payload, app_1.config.jwt.secret, options);
    }
    // Verify temporary token
    verifyTemporaryToken(token, purpose) {
        try {
            const decoded = (0, jsonwebtoken_1.verify)(token, app_1.config.jwt.secret);
            if (decoded.type !== "PRE_AUTH" || decoded.purpose !== purpose) {
                throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.invalidTokenType);
            }
            return decoded;
        }
        catch (error) {
            return this.handleJwtError(error);
        }
    }
    verifyAccessToken(token) {
        try {
            const decoded = (0, jsonwebtoken_1.verify)(token, app_1.config.jwt.secret);
            if (decoded.type !== token_enum_1.TokenType.ACCESS) {
                throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.invalidTokenType);
            }
            return decoded;
        }
        catch (error) {
            return this.handleJwtError(error);
        }
    }
    verifyRefreshToken(token) {
        try {
            const decoded = (0, jsonwebtoken_1.verify)(token, app_1.config.jwt.refreshSecret || app_1.config.jwt.secret);
            if (decoded.type !== token_enum_1.TokenType.REFRESH) {
                throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.invalidTokenType);
            }
            return decoded;
        }
        catch (error) {
            return this.handleJwtError(error);
        }
    }
    // Generic token verification function
    verifyToken(token, secret = app_1.config.jwt.secret) {
        try {
            return (0, jsonwebtoken_1.verify)(token, secret);
        }
        catch (error) {
            return this.handleJwtError(error);
        }
    }
    // Handle JWT errors in a consistent way
    handleJwtError(error) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        if (error instanceof jsonwebtoken_1.TokenExpiredError) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.expiredToken);
        }
        if (error instanceof jsonwebtoken_1.JsonWebTokenError) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.invalidToken);
        }
        if (error instanceof jsonwebtoken_1.NotBeforeError) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.tokenNotActive);
        }
        throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.invalidToken);
    }
    async refreshAccessToken(refreshToken, user) {
        const decoded = this.verifyRefreshToken(refreshToken);
        if (decoded.userId !== user.id) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.tokenUserMismatch);
        }
        return this.generateAccessToken(user);
    }
    async refreshTokens(refreshToken, user) {
        const decoded = this.verifyRefreshToken(refreshToken);
        if (decoded.userId !== user.id) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.tokenUserMismatch);
        }
        return this.generateTokens(user);
    }
    getTokenMetadata(token) {
        try {
            const decoded = (0, jsonwebtoken_1.decode)(token);
            if (!decoded || !decoded.iat || !decoded.exp || !decoded.type)
                return null;
            return {
                issuedAt: new Date(decoded.iat * 1000),
                expiresAt: new Date(decoded.exp * 1000),
                type: decoded.type,
            };
        }
        catch (_a) {
            return null;
        }
    }
    extractTokenFromHeader(authorization) {
        if (!authorization) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.noToken);
        }
        const [type, token] = authorization.split(" ");
        if (type !== "Bearer") {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.invalidTokenFormat);
        }
        if (!token) {
            throw ApplicationError_1.ApplicationError.Unauthorized(commonMessages_1.commonMessages.tokenMessages.errors.noToken);
        }
        return token;
    }
    createAuthorizationHeader(token) {
        return `Bearer ${token}`;
    }
    isTokenExpired(token) {
        try {
            const decoded = (0, jsonwebtoken_1.decode)(token);
            if (!decoded.exp)
                return true;
            return Date.now() >= decoded.exp * 1000;
        }
        catch (_a) {
            return true;
        }
    }
    getTokenTimeToExpiry(token) {
        try {
            const decoded = (0, jsonwebtoken_1.decode)(token);
            if (!decoded.exp)
                return 0;
            return Math.max(0, decoded.exp - Math.floor(Date.now() / 1000));
        }
        catch (_a) {
            return 0;
        }
    }
};
exports.TokenService = TokenService;
exports.TokenService = TokenService = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], TokenService);
//# sourceMappingURL=token.service.js.map