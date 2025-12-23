"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAllowanceLeaveRulesSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidGrantedAllowances: {
        en: "Granted allowances must be an array of allowance IDs",
        ar: "يجب أن تكون البدلات الممنوحة عبارة عن مصفوفة من معرفات البدلات",
    },
    invalidNotGrantedAllowances: {
        en: "Not granted allowances must be an array of allowance IDs",
        ar: "يجب أن تكون البدلات غير الممنوحة عبارة عن مصفوفة من معرفات البدلات",
    },
    invalidExemptedEmployees: {
        en: "Exempted employees must be an array of employee IDs",
        ar: "يجب أن يكون الموظفون المستثنون عبارة عن مصفوفة من معرفات الموظفين",
    },
    duplicateAllowance: {
        en: "An allowance cannot be both granted and not granted at the same time",
        ar: "لا يمكن منح البدل وعدم منحه في نفس الوقت",
    },
    duplicateAllowanceInGranted: {
        en: "Duplicate allowance ID found in granted allowances",
        ar: "تم العثور على معرف بدل مكرر في البدلات الممنوحة",
    },
    duplicateAllowanceInNotGranted: {
        en: "Duplicate allowance ID found in not granted allowances",
        ar: "تم العثور على معرف بدل مكرر في البدلات غير الممنوحة",
    },
    duplicateEmployeeId: {
        en: "Duplicate employee ID found in exempted employees",
        ar: "تم العثور على معرف موظف مكرر في الموظفين المستثنين",
    },
});
const ensureNoDuplicates = (array) => {
    return array.length === new Set(array).size;
};
const updateAllowanceLeaveRulesSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        vacationRules: zod_1.z
            .object({
            grantedAllowances: zod_1.z
                .array(zod_1.z.string())
                .optional()
                .default([])
                .refine(ensureNoDuplicates, {
                message: getLocalizedMessage(messages.duplicateAllowanceInGranted, lang),
            }),
            notGrantedAllowances: zod_1.z
                .array(zod_1.z.string())
                .optional()
                .default([])
                .refine(ensureNoDuplicates, {
                message: getLocalizedMessage(messages.duplicateAllowanceInNotGranted, lang),
            }),
        })
            .optional()
            .refine((data) => {
            if (!data)
                return true;
            // Check for duplicates between granted and not granted lists
            const granted = data.grantedAllowances || [];
            const notGranted = data.notGrantedAllowances || [];
            const intersection = granted.filter((id) => notGranted.includes(id));
            return intersection.length === 0;
        }, {
            message: getLocalizedMessage(messages.duplicateAllowance, lang),
        }),
        sickLeaveRules: zod_1.z
            .object({
            grantedAllowances: zod_1.z
                .array(zod_1.z.string())
                .optional()
                .default([])
                .refine(ensureNoDuplicates, {
                message: getLocalizedMessage(messages.duplicateAllowanceInGranted, lang),
            }),
            notGrantedAllowances: zod_1.z
                .array(zod_1.z.string())
                .optional()
                .default([])
                .refine(ensureNoDuplicates, {
                message: getLocalizedMessage(messages.duplicateAllowanceInNotGranted, lang),
            }),
        })
            .optional()
            .refine((data) => {
            if (!data)
                return true;
            // Check for duplicates between granted and not granted lists
            const granted = data.grantedAllowances || [];
            const notGranted = data.notGrantedAllowances || [];
            const intersection = granted.filter((id) => notGranted.includes(id));
            return intersection.length === 0;
        }, {
            message: getLocalizedMessage(messages.duplicateAllowance, lang),
        }),
        exemptedEmployees: zod_1.z
            .array(zod_1.z.string())
            .optional()
            .default([])
            .refine(ensureNoDuplicates, {
            message: getLocalizedMessage(messages.duplicateEmployeeId, lang),
        }),
    });
};
exports.updateAllowanceLeaveRulesSchema = updateAllowanceLeaveRulesSchema;
//# sourceMappingURL=allowance-leave-rules.validation.js.map