"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateNurseSchema = exports.createNurseSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// ========================
// NURSES VALIDATION
// ========================
const createNurseValidationMessages = (lang) => ({
    invalidEmployeeId: {
        en: "Employee is required",
        ar: "الموظف مطلوب",
    },
    invalidBranchId: {
        en: "Branch is required",
        ar: "الفرع مطلوب",
    },
});
const createNurseSchema = (lang = "en") => {
    const messages = createNurseValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        branchId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        }),
    });
};
exports.createNurseSchema = createNurseSchema;
const updateNurseSchema = (lang = "en") => {
    const messages = createNurseValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional(),
        branchId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        })
            .optional(),
    });
};
exports.updateNurseSchema = updateNurseSchema;
//# sourceMappingURL=nurses.validation.js.map