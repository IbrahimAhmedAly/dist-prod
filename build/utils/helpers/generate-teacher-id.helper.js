"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTeacherId = void 0;
/**
 * Generates a unique, user-friendly Teacher ID without database checks
 * Format: TEACH{YYYYMMDD}{RANDOM4}
 * Example: TEACH202512074523
 *
 * This format provides:
 * - User-friendly prefix "TEACH"
 * - Date component for easy searching and organization
 * - 4 random digits (10,000 possibilities per day)
 * - Extremely low collision probability without DB checks
 */
const generateTeacherId = () => {
    const now = new Date();
    // Format date as YYYYMMDD
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const dateComponent = `${year}${month}${day}`;
    // Generate 4 random digits (0000-9999)
    const randomComponent = Math.floor(Math.random() * 10000)
        .toString()
        .padStart(4, '0');
    return `TEACH${dateComponent}${randomComponent}`;
};
exports.generateTeacherId = generateTeacherId;
//# sourceMappingURL=generate-teacher-id.helper.js.map