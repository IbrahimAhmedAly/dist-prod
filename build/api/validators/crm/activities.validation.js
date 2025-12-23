"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateActivitySchema = exports.createActivitySchema = exports.updateActivityTypeSchema = exports.createActivityTypeSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidActivityName: {
        en: "Activity name is required",
        ar: "اسم النشاط مطلوب",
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
    invalidActivityTypeId: {
        en: "Activity type is required",
        ar: "نوع النشاط مطلوب",
    },
    invalidDealId: {
        en: "Invalid deal ID",
        ar: "معرف الصفقة غير صالح",
    },
    invalidOwnerId: {
        en: "Invalid owner ID",
        ar: "معرف المالك غير صالح",
    },
    invalidStatus: {
        en: "Invalid status value",
        ar: "قيمة الحالة غير صالحة",
    },
    invalidNameEn: {
        en: "English name is required",
        ar: "الاسم باللغة الإنجليزية مطلوب",
    },
    invalidNameAr: {
        en: "Arabic name is required",
        ar: "الاسم باللغة العربية مطلوب",
    },
});
// ActivityType validation schemas
const createActivityTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        nameEn: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidNameEn, lang),
        }),
        nameAr: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        }),
    });
};
exports.createActivityTypeSchema = createActivityTypeSchema;
const updateActivityTypeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        nameEn: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidNameEn, lang),
        })
            .optional(),
        nameAr: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        })
            .optional(),
    });
};
exports.updateActivityTypeSchema = updateActivityTypeSchema;
// Activity validation schemas
const createActivitySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        activityName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidActivityName, lang),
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
        activityTypeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidActivityTypeId, lang),
        }),
        dealId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidDealId, lang),
        })
            .optional(),
        ownerId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidOwnerId, lang),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.ActivityStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
    })
        .refine((data) => data.endDate >= data.startDate, {
        message: getLocalizedMessage(createValidationMessages(lang).invalidDateRange, lang),
        path: ["endDate"],
    });
};
exports.createActivitySchema = createActivitySchema;
const updateActivitySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        activityName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidActivityName, lang),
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
        activityTypeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidActivityTypeId, lang),
        })
            .optional(),
        dealId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidDealId, lang),
        })
            .optional()
            .nullable(),
        ownerId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidOwnerId, lang),
        })
            .optional()
            .nullable(),
        status: zod_1.z
            .nativeEnum(client_1.ActivityStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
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
        message: getLocalizedMessage(createValidationMessages(lang).invalidDateRange, lang),
        path: ["endDate"],
    });
};
exports.updateActivitySchema = updateActivitySchema;
//# sourceMappingURL=activities.validation.js.map