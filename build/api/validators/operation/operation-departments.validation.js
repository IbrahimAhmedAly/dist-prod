"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOperationDepartmentSchema = exports.createOperationDepartmentSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidEmployeeId: {
        en: "Employee is required",
        ar: "الموظف مطلوب",
    },
    invalidDepartmentId: {
        en: "Department is required",
        ar: "القسم مطلوب",
    },
    invalidJobTitleId: {
        en: "Job title is required",
        ar: "المسمى الوظيفي مطلوب",
    },
    invalidBranchIds: {
        en: "At least one branch must be selected",
        ar: "يجب اختيار فرع واحد على الأقل",
    },
    invalidBranchId: {
        en: "Invalid branch ID format",
        ar: "صيغة معرف الفرع غير صحيحة",
    },
    invalidUuid: {
        en: "Invalid ID format",
        ar: "صيغة المعرف غير صحيحة",
    },
});
const createOperationDepartmentSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        departmentId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidDepartmentId, lang),
        }),
        jobTitleId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidJobTitleId, lang),
        }),
        branchIds: zod_1.z
            .array(zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        }))
            .min(1, {
            message: getLocalizedMessage(messages.invalidBranchIds, lang),
        }),
    });
};
exports.createOperationDepartmentSchema = createOperationDepartmentSchema;
const updateOperationDepartmentSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional(),
        departmentId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidDepartmentId, lang),
        })
            .optional(),
        jobTitleId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidJobTitleId, lang),
        })
            .optional(),
        branchIds: zod_1.z
            .array(zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        }))
            .min(1, {
            message: getLocalizedMessage(messages.invalidBranchIds, lang),
        })
            .optional(),
    });
};
exports.updateOperationDepartmentSchema = updateOperationDepartmentSchema;
//# sourceMappingURL=operation-departments.validation.js.map