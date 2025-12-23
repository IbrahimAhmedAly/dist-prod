"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateFingerprintExclusionSchema = exports.createFingerprintExclusionSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    branchIdRequired: {
        en: "Branch ID is required",
        ar: "معرف الفرع مطلوب",
    },
    employeeIdsRequired: {
        en: "At least one employee ID is required",
        ar: "مطلوب معرف موظف واحد على الأقل",
    },
    reasonInvalid: {
        en: "Reason must be a string",
        ar: "يجب أن يكون السبب نصًا",
    },
});
const createFingerprintExclusionSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        branchId: zod_1.z.string({
            required_error: getLocalizedMessage(messages.branchIdRequired, lang),
        }),
        employeeIds: zod_1.z.array(zod_1.z.string()).min(1, {
            message: getLocalizedMessage(messages.employeeIdsRequired, lang),
        }),
        reason: zod_1.z.string().optional(),
    });
};
exports.createFingerprintExclusionSchema = createFingerprintExclusionSchema;
const updateFingerprintExclusionSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        branchId: zod_1.z.string({
            required_error: getLocalizedMessage(messages.branchIdRequired, lang),
        }),
        addEmployeeIds: zod_1.z.array(zod_1.z.string()).optional(),
        removeEmployeeIds: zod_1.z.array(zod_1.z.string()).optional(),
        reason: zod_1.z.string().optional(),
    });
};
exports.updateFingerprintExclusionSchema = updateFingerprintExclusionSchema;
//# sourceMappingURL=fingerprint-exclusion.validation.js.map