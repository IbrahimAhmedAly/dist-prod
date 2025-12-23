"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateIndicatorSchema = exports.createIndicatorSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidName: {
        en: "Name is required",
        ar: "الاسم مطلوب",
    },
    invalidDescription: {
        en: "Description must be a valid string",
        ar: "الوصف يجب أن يكون نصًا صالحًا",
    },
    invalidBranchId: {
        en: "Branch ID is required",
        ar: "معرف الفرع مطلوب",
    },
    invalidDepartmentId: {
        en: "Department ID is required",
        ar: "معرف القسم مطلوب",
    },
    invalidJobTitleId: {
        en: "Job Title ID is required",
        ar: "معرف المسمى الوظيفي مطلوب",
    },
    invalidPerformanceAttendanceRate: {
        en: "Performance attendance rate must be between 1 and 5",
        ar: "معدل أداء الحضور يجب أن يكون بين 1 و 5",
    },
});
const createIndicatorSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        branchId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        }),
        departmentId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidDepartmentId, lang),
        }),
        jobTitleId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidJobTitleId, lang),
        }),
        performanceAttendanceRate: zod_1.z
            .number()
            .min(1, {
            message: getLocalizedMessage(messages.invalidPerformanceAttendanceRate, lang),
        })
            .max(5, {
            message: getLocalizedMessage(messages.invalidPerformanceAttendanceRate, lang),
        }),
    });
};
exports.createIndicatorSchema = createIndicatorSchema;
const updateIndicatorSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        branchId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        })
            .optional(),
        departmentId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidDepartmentId, lang),
        })
            .optional(),
        jobTitleId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidJobTitleId, lang),
        })
            .optional(),
        performanceAttendanceRate: zod_1.z
            .number()
            .min(1, {
            message: getLocalizedMessage(messages.invalidPerformanceAttendanceRate, lang),
        })
            .max(5, {
            message: getLocalizedMessage(messages.invalidPerformanceAttendanceRate, lang),
        })
            .optional(),
    });
};
exports.updateIndicatorSchema = updateIndicatorSchema;
//# sourceMappingURL=indicator.validation.js.map