"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTimeFormat = void 0;
/**
 * Validates that the string is in the format "HH:MM AM/PM"
 * Examples: "09:00 AM", "05:30 PM"
 */
const validateTimeFormat = (timeString) => {
    // Regular expression for HH:MM AM/PM format
    const timeRegex = /^(0?[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM|am|pm)$/;
    return timeRegex.test(timeString);
};
exports.validateTimeFormat = validateTimeFormat;
//# sourceMappingURL=time.validator.js.map