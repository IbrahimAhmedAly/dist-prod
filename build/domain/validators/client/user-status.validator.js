"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserStatusUtils = void 0;
const user_status_enum_1 = require("@/domain/enums/user-status.enum");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const authMessages_1 = require("@/utils/i18n/client/authMessages");
class UserStatusUtils {
    /**
     * Validates if a user can generate OTP based on their status
     */
    static validateUserCanGenerateOtp(user) {
        if (user) {
            if (user.status === user_status_enum_1.UserStatus.BANNED) {
                throw ApplicationError_1.ApplicationError.Forbidden(authMessages_1.messages.auth.errors.accountBanned);
            }
            if (user.status === user_status_enum_1.UserStatus.SUSPENDED) {
                throw ApplicationError_1.ApplicationError.Forbidden(authMessages_1.messages.auth.errors.accountSuspended);
            }
            if (!user.isActive) {
                throw ApplicationError_1.ApplicationError.Forbidden(authMessages_1.messages.auth.errors.accountInactive);
            }
        }
        return;
    }
    /**
     * Validates if a user can log in based on their status
     */
    static validateUserCanLogin(user) {
        if (user.status === user_status_enum_1.UserStatus.BANNED) {
            throw ApplicationError_1.ApplicationError.Forbidden(authMessages_1.messages.auth.errors.accountBanned);
        }
        if (user.status === user_status_enum_1.UserStatus.SUSPENDED) {
            throw ApplicationError_1.ApplicationError.Forbidden(authMessages_1.messages.auth.errors.accountSuspended);
        }
        if (!user.isActive) {
            throw ApplicationError_1.ApplicationError.Forbidden(authMessages_1.messages.auth.errors.accountInactive);
        }
        return;
    }
}
exports.UserStatusUtils = UserStatusUtils;
//# sourceMappingURL=user-status.validator.js.map