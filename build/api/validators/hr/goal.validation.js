"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGoalSchema = exports.createGoalSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidBranchId: {
        en: "Branch ID is required",
        ar: "معرف الفرع مطلوب",
    },
    invalidGoalTypeId: {
        en: "Goal type ID is required",
        ar: "معرف نوع الهدف مطلوب",
    },
    invalidStartDate: {
        en: "Start date is required and must be valid",
        ar: "تاريخ البداية مطلوب ويجب أن يكون صالحًا",
    },
    invalidEndDate: {
        en: "End date is required and must be valid",
        ar: "تاريخ الانتهاء مطلوب ويجب أن يكون صالحًا",
    },
    endDateBeforeStartDate: {
        en: "End date cannot be before start date",
        ar: "لا يمكن أن يكون تاريخ الانتهاء قبل تاريخ البداية",
    },
    invalidSubject: {
        en: "Subject is required",
        ar: "الموضوع مطلوب",
    },
    subjectTooShort: {
        en: "Subject must be at least 3 characters long",
        ar: "الموضوع يجب أن يكون على الأقل 3 أحرف",
    },
    subjectTooLong: {
        en: "Subject must be less than 200 characters",
        ar: "الموضوع يجب أن يكون أقل من 200 حرف",
    },
    targetAchievementTooLong: {
        en: "Target achievement must be less than 500 characters",
        ar: "الهدف المستهدف يجب أن يكون أقل من 500 حرف",
    },
    descriptionTooLong: {
        en: "Description must be less than 1000 characters",
        ar: "الوصف يجب أن يكون أقل من 1000 حرف",
    },
    invalidStatus: {
        en: "Invalid goal status",
        ar: "حالة الهدف غير صالحة",
    },
    invalidRate: {
        en: "Rate must be between 1 and 5",
        ar: "التقييم يجب أن يكون بين 1 و 5",
    },
    invalidProgress: {
        en: "Progress must be between 0 and 100",
        ar: "التقدم يجب أن يكون بين 0 و 100",
    },
});
const createGoalSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        branchId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        }),
        goalTypeId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidGoalTypeId, lang),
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
        subject: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidSubject, lang),
        })
            .min(3, {
            message: getLocalizedMessage(messages.subjectTooShort, lang),
        })
            .max(200, {
            message: getLocalizedMessage(messages.subjectTooLong, lang),
        }),
        targetAchievement: zod_1.z
            .string()
            .max(500, {
            message: getLocalizedMessage(messages.targetAchievementTooLong, lang),
        })
            .optional(),
        description: zod_1.z
            .string()
            .max(1000, {
            message: getLocalizedMessage(messages.descriptionTooLong, lang),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.GoalStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        rate: zod_1.z
            .number()
            .min(1, {
            message: getLocalizedMessage(messages.invalidRate, lang),
        })
            .max(5, {
            message: getLocalizedMessage(messages.invalidRate, lang),
        })
            .optional(),
        progress: zod_1.z
            .number()
            .min(0, {
            message: getLocalizedMessage(messages.invalidProgress, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.invalidProgress, lang),
        })
            .optional(),
    })
        .refine((data) => {
        return data.endDate > data.startDate;
    }, {
        message: getLocalizedMessage(messages.endDateBeforeStartDate, lang),
        path: ["endDate"],
    });
};
exports.createGoalSchema = createGoalSchema;
const updateGoalSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        branchId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidBranchId, lang),
        })
            .optional(),
        goalTypeId: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidGoalTypeId, lang),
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
        subject: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidSubject, lang),
        })
            .min(3, {
            message: getLocalizedMessage(messages.subjectTooShort, lang),
        })
            .max(200, {
            message: getLocalizedMessage(messages.subjectTooLong, lang),
        })
            .optional(),
        targetAchievement: zod_1.z
            .string()
            .max(500, {
            message: getLocalizedMessage(messages.targetAchievementTooLong, lang),
        })
            .optional(),
        description: zod_1.z
            .string()
            .max(1000, {
            message: getLocalizedMessage(messages.descriptionTooLong, lang),
        })
            .optional(),
        status: zod_1.z
            .nativeEnum(client_1.GoalStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        rate: zod_1.z
            .number()
            .min(1, {
            message: getLocalizedMessage(messages.invalidRate, lang),
        })
            .max(5, {
            message: getLocalizedMessage(messages.invalidRate, lang),
        })
            .optional(),
        progress: zod_1.z
            .number()
            .min(0, {
            message: getLocalizedMessage(messages.invalidProgress, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.invalidProgress, lang),
        })
            .optional(),
    })
        .refine((data) => {
        if (data.startDate && data.endDate) {
            return data.endDate > data.startDate;
        }
        return true;
    }, {
        message: getLocalizedMessage(messages.endDateBeforeStartDate, lang),
        path: ["endDate"],
    });
};
exports.updateGoalSchema = updateGoalSchema;
//# sourceMappingURL=goal.validation.js.map