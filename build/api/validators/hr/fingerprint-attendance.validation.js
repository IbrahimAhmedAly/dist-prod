"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadAttendanceSchema = void 0;
const zod_1 = require("zod");
exports.uploadAttendanceSchema = zod_1.z.object({
    processingMonth: zod_1.z
        .string()
        .regex(/^\d{4}-\d{2}$/, {
        message: "Processing month must be in format YYYY-MM",
    })
        .optional(),
});
//# sourceMappingURL=fingerprint-attendance.validation.js.map