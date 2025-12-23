"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationError = exports.ErrorCode = void 0;
var ErrorCode;
(function (ErrorCode) {
    ErrorCode["VALIDATION_ERROR"] = "VALIDATION_ERROR";
    ErrorCode["UNAUTHORIZED"] = "UNAUTHORIZED";
    ErrorCode["FORBIDDEN"] = "FORBIDDEN";
    ErrorCode["NOT_FOUND"] = "NOT_FOUND";
    ErrorCode["CONFLICT"] = "CONFLICT";
    ErrorCode["RATE_LIMIT"] = "RATE_LIMIT";
    ErrorCode["INTERNAL_SERVER"] = "INTERNAL_SERVER";
    ErrorCode["BAD_REQUEST"] = "BAD_REQUEST";
})(ErrorCode || (exports.ErrorCode = ErrorCode = {}));
class ApplicationError extends Error {
    constructor(message, statusCode = 500, metadata = {}, originalError) {
        super(typeof message === "string" ? message : message.en);
        this.statusCode = statusCode;
        this.metadata = metadata;
        this.originalError = originalError;
        this.name = this.constructor.name;
        this.timestamp = new Date();
        this.operational = this.statusCode < 500;
        // Store the localized message if provided
        if (typeof message !== "string") {
            this.localizedMessage = message;
        }
        Error.captureStackTrace(this, this.constructor);
        if (!this.operational) {
            this.logError();
        }
    }
    logError() {
        console.error({
            name: this.name,
            message: this.message,
            statusCode: this.statusCode,
            metadata: this.metadata,
            timestamp: this.timestamp,
            stack: this.stack,
            originalError: this.originalError,
        });
    }
    toJSON() {
        var _a;
        if (this.metadata.code === ErrorCode.VALIDATION_ERROR) {
            return {
                success: false,
                code: this.statusCode,
                message: this.message,
                errors: ((_a = this.metadata.details) === null || _a === void 0 ? void 0 : _a.errors) || [],
                timestamp: this.timestamp,
            };
        }
        return Object.assign(Object.assign(Object.assign({ success: false, message: this.localizedMessage || this.message }, (this.metadata.field && { field: this.metadata.field })), (this.metadata.details && { details: this.metadata.details })), { timestamp: this.timestamp });
    }
    // Factory methods for common errors
    static BadRequest(message, metadata) {
        return new ApplicationError(message, 400, Object.assign({ code: ErrorCode.BAD_REQUEST }, metadata));
    }
    static NotFound(message, metadata) {
        return new ApplicationError(message, 404, Object.assign({ code: ErrorCode.NOT_FOUND }, metadata));
    }
    static Unauthorized(message = "Unauthorized", metadata) {
        return new ApplicationError(message, 401, Object.assign({ code: ErrorCode.UNAUTHORIZED }, metadata));
    }
    static Forbidden(message = "Forbidden", metadata) {
        return new ApplicationError(message, 403, Object.assign({ code: ErrorCode.FORBIDDEN }, metadata));
    }
    static ValidationError(message, metadata) {
        return new ApplicationError(message, 400, Object.assign({ code: ErrorCode.VALIDATION_ERROR }, metadata));
    }
    static Conflict(message, metadata) {
        return new ApplicationError(message, 409, Object.assign({ code: ErrorCode.CONFLICT }, metadata));
    }
    static Internal(message, metadata) {
        return new ApplicationError(message, 500, Object.assign({ code: ErrorCode.INTERNAL_SERVER }, metadata));
    }
}
exports.ApplicationError = ApplicationError;
//# sourceMappingURL=ApplicationError.js.map