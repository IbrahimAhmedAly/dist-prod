"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCampaignSchema = exports.createCampaignSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidCampaignName: {
        en: "Campaign name is required",
        ar: "اسم الحملة مطلوب",
    },
    invalidCampaignGroup: {
        en: "Campaign group is required",
        ar: "مجموعة الحملة مطلوبة",
    },
    invalidTopic: {
        en: "Topic is required",
        ar: "الموضوع مطلوب",
    },
    invalidStartDate: {
        en: "Start date is required",
        ar: "تاريخ البداية مطلوب",
    },
    invalidEndDate: {
        en: "End date is required",
        ar: "تاريخ النهاية مطلوب",
    },
    invalidDateRange: {
        en: "End date must be after start date",
        ar: "يجب أن يكون تاريخ النهاية بعد تاريخ البداية",
    },
});
const createCampaignSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        campaignName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidCampaignName, lang),
        }),
        campaignGroup: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidCampaignGroup, lang),
        }),
        topic: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidTopic, lang),
        }),
        startDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStartDate, lang),
            }),
        }),
        endDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidEndDate, lang),
            }),
        }),
    })
        .refine((data) => data.endDate >= data.startDate, {
        message: getLocalizedMessage(messages.invalidDateRange, lang),
        path: ["endDate"],
    });
};
exports.createCampaignSchema = createCampaignSchema;
const updateCampaignSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        campaignName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidCampaignName, lang),
        })
            .optional(),
        campaignGroup: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidCampaignGroup, lang),
        })
            .optional(),
        topic: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidTopic, lang),
        })
            .optional(),
        startDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStartDate, lang),
            }),
        })
            .optional(),
        endDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidEndDate, lang),
            }),
        })
            .optional(),
    })
        .refine((data) => {
        if (data.startDate && data.endDate) {
            return data.endDate >= data.startDate;
        }
        return true;
    }, {
        message: getLocalizedMessage(messages.invalidDateRange, lang),
        path: ["endDate"],
    });
};
exports.updateCampaignSchema = updateCampaignSchema;
//# sourceMappingURL=campaigns.validation.js.map