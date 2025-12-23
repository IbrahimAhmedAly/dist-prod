"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTwoDecimals = void 0;
// NEW: Format to exactly 2 decimal places without rounding
const formatTwoDecimals = (num) => {
    // Convert to string with many decimal places to avoid any built-in rounding
    const str = num.toString();
    // Find decimal position
    const decimalPos = str.indexOf(".");
    if (decimalPos === -1)
        return num; // No decimal
    // Get up to 2 places after decimal without rounding
    const truncated = str.substring(0, decimalPos + 3);
    // Convert back to number
    return parseFloat(truncated);
};
exports.formatTwoDecimals = formatTwoDecimals;
//# sourceMappingURL=format-decimal.js.map