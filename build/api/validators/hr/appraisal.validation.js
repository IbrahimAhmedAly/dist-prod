"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAppraisalSchema = exports.createAppraisalSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidBranchId: {
        en: "Branch ID is required",
        ar: "معرف الفرع مطلوب",
    },
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    invalidMonth: {
        en: "Month is required and must be a valid date",
        ar: "الشهر مطلوب ويجب أن يكون تاريخًا صالحًا",
    },
    invalidRemarks: {
        en: "Remarks must be a valid string",
        ar: "الملاحظات يجب أن تكون نصًا صالحًا",
    },
});
const createAppraisalSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        branchId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        }),
        employeeId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        month: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidMonth, lang),
            }),
        }),
        remarks: zod_1.z.string().optional(),
    });
};
exports.createAppraisalSchema = createAppraisalSchema;
const updateAppraisalSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        branchId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        })
            .optional(),
        employeeId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional(),
        month: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidMonth, lang),
            }),
        })
            .optional(),
        remarks: zod_1.z.string().optional(),
    });
};
exports.updateAppraisalSchema = updateAppraisalSchema;
//# sourceMappingURL=appraisal.validation.js.map