"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAnalyticsSchema = exports.updateEmailCampaignSchema = exports.createEmailCampaignSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidSubject: {
        en: "Subject is required",
        ar: "الموضوع مطلوب",
    },
    invalidLaunchedDate: {
        en: "Launched date is required",
        ar: "تاريخ الإطلاق مطلوب",
    },
    invalidEmployeeIds: {
        en: "At least one employee must be selected",
        ar: "يجب اختيار موظف واحد على الأقل",
    },
    invalidEmployeeId: {
        en: "Invalid employee ID format",
        ar: "صيغة معرف الموظف غير صحيحة",
    },
    invalidAction: {
        en: "Invalid action type",
        ar: "نوع الإجراء غير صحيح",
    },
});
const createEmailCampaignSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        subject: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidSubject, lang),
        }),
        launchedDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidLaunchedDate, lang),
            }),
        }),
        employeeIds: zod_1.z
            .array(zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }))
            .min(1, {
            message: getLocalizedMessage(messages.invalidEmployeeIds, lang),
        }),
    });
};
exports.createEmailCampaignSchema = createEmailCampaignSchema;
const updateEmailCampaignSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        subject: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidSubject, lang),
        })
            .optional(),
        launchedDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidLaunchedDate, lang),
            }),
        })
            .optional(),
    });
};
exports.updateEmailCampaignSchema = updateEmailCampaignSchema;
const updateAnalyticsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        action: zod_1.z.enum(["delivered", "opened", "clicked"], {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidAction, lang),
            }),
        }),
    });
};
exports.updateAnalyticsSchema = updateAnalyticsSchema;
//# sourceMappingURL=email-campaigns.validation.js.map