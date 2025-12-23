"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVacationSchema = exports.createVacationSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    invalidType: {
        en: "Invalid vacation type",
        ar: "نوع الإجازة غير صالح",
    },
    invalidStartDate: {
        en: "Start date is required and must be valid",
        ar: "تاريخ البدء مطلوب ويجب أن يكون صالحًا",
    },
    invalidEndDate: {
        en: "End date is required and must be valid",
        ar: "تاريخ الانتهاء مطلوب ويجب أن يكون صالحًا",
    },
    endDateBeforeStartDate: {
        en: "End date cannot be before start date",
        ar: "لا يمكن أن يكون تاريخ الانتهاء قبل تاريخ البدء",
    },
    startDateInPast: {
        en: "Start date cannot be in the past",
        ar: "لا يمكن أن يكون تاريخ البدء في الماضي",
    },
    invalidStatus: {
        en: "Invalid payment status",
        ar: "حالة الدفع غير صالحة",
    },
});
const createVacationSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day
    return zod_1.z
        .object({
        employeeId: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        type: zod_1.z.nativeEnum(client_1.VacationType, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidType, lang),
            }),
        }),
        startDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStartDate, lang),
            }),
        })
            .refine((date) => date >= today, {
            message: getLocalizedMessage(messages.startDateInPast, lang),
        }),
        endDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidEndDate, lang),
            }),
        }),
        status: zod_1.z.nativeEnum(client_1.VacationStatus, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        }),
    })
        .refine((data) => data.endDate >= data.startDate, {
        message: getLocalizedMessage(messages.endDateBeforeStartDate, lang),
        path: ["endDate"],
    });
};
exports.createVacationSchema = createVacationSchema;
const updateVacationSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        type: zod_1.z
            .nativeEnum(client_1.VacationType, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidType, lang),
            }),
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
        status: zod_1.z
            .nativeEnum(client_1.VacationStatus, {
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
        message: getLocalizedMessage(messages.endDateBeforeStartDate, lang),
        path: ["endDate"],
    });
};
exports.updateVacationSchema = updateVacationSchema;
//# sourceMappingURL=vacation.validation.js.map