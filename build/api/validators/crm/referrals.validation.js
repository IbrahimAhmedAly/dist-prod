"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateReferralSchema = exports.createReferralSchema = exports.updateReferralTypeSchema = exports.createReferralTypeSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    // ReferralType validations
    invalidNameEn: {
        en: "English name is required",
        ar: "الاسم باللغة الإنجليزية مطلوب",
    },
    invalidNameAr: {
        en: "Arabic name is required",
        ar: "الاسم باللغة العربية مطلوب",
    },
    // Referral validations
    invalidEmployeeId: {
        en: "Employee is required",
        ar: "الموظف مطلوب",
    },
    invalidReferralCode: {
        en: "Referral code is required",
        ar: "رمز الإحالة مطلوب",
    },
    invalidReferralTo: {
        en: "Referral platform is required",
        ar: "منصة الإحالة مطلوبة",
    },
    invalidReferralTypeId: {
        en: "Referral type is required",
        ar: "نوع الإحالة مطلوب",
    },
    invalidNumberOfUsage: {
        en: "Number of usage must be a positive number",
        ar: "عدد مرات الاستخدام يجب أن يكون رقماً موجباً",
    },
    invalidStatus: {
        en: "Invalid status value",
        ar: "قيمة الحالة غير صالحة",
    },
    invalidDate: {
        en: "Invalid date format",
        ar: "تنسيق التاريخ غير صالح",
    },
    invalidBenefitType: {
        en: "Invalid benefit type",
        ar: "نوع الفائدة غير صالح",
    },
    invalidBenefitValue: {
        en: "Benefit value must be a positive number",
        ar: "قيمة الفائدة يجب أن تكون رقماً موجباً",
    },
});
// ReferralType validation schemas
const createReferralTypeSchema = (lang = "en") => {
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
exports.createReferralTypeSchema = createReferralTypeSchema;
const updateReferralTypeSchema = (lang = "en") => {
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
exports.updateReferralTypeSchema = updateReferralTypeSchema;
// Referral validation schemas
const createReferralSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        referralCode: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidReferralCode, lang),
        }),
        referralTo: zod_1.z.nativeEnum(client_1.Platform, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidReferralTo, lang),
            }),
        }),
        referralTypeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidReferralTypeId, lang),
        }),
        numberOfUsage: zod_1.z
            .number()
            .int()
            .min(0, {
            message: getLocalizedMessage(messages.invalidNumberOfUsage, lang),
        })
            .optional(),
        lastReferralDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidDate, lang),
            }),
        })
            .optional(),
        benefitType: zod_1.z
            .nativeEnum(client_1.BenefitType, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidBenefitType, lang),
            }),
        })
            .optional(),
        benefitValue: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidBenefitValue, lang),
        })
            .optional(),
    });
};
exports.createReferralSchema = createReferralSchema;
const updateReferralSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional(),
        referralCode: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidReferralCode, lang),
        })
            .optional(),
        referralTo: zod_1.z
            .nativeEnum(client_1.Platform, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidReferralTo, lang),
            }),
        })
            .optional(),
        referralTypeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidReferralTypeId, lang),
        })
            .optional(),
        numberOfUsage: zod_1.z
            .number()
            .int()
            .min(0, {
            message: getLocalizedMessage(messages.invalidNumberOfUsage, lang),
        })
            .optional(),
        lastReferralDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidDate, lang),
            }),
        })
            .optional()
            .nullable(),
        benefitType: zod_1.z
            .nativeEnum(client_1.BenefitType, {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidBenefitType, lang),
            }),
        })
            .optional(),
        benefitValue: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidBenefitValue, lang),
        })
            .optional(),
    });
};
exports.updateReferralSchema = updateReferralSchema;
//# sourceMappingURL=referrals.validation.js.map