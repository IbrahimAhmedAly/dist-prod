"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAllowanceSchema = exports.createAllowanceSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const allowanceValidationMessages = {
    employeeIdRequired: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    allowanceTypeRequired: {
        en: "Allowance type is required",
        ar: "نوع البدل مطلوب",
    },
    allowanceTypeInvalid: {
        en: "Invalid allowance type",
        ar: "نوع البدل غير صالح",
    },
    allowanceSettingIdRequired: {
        en: "Allowance setting ID is required",
        ar: "معرف إعداد البدل مطلوب",
    },
    paymentMethodRequired: {
        en: "Payment method is required",
        ar: "طريقة الدفع مطلوبة",
    },
    paymentMethodInvalid: {
        en: "Invalid payment method",
        ar: "طريقة الدفع غير صالحة",
    },
    assignDateRequired: {
        en: "Assign date is required",
        ar: "تاريخ التعيين مطلوب",
    },
    assignDateInvalid: {
        en: "Invalid assign date format",
        ar: "تنسيق تاريخ التعيين غير صالح",
    },
};
const createAllowanceSchema = (lang = "en") => {
    const messages = allowanceValidationMessages;
    return zod_1.z.object({
        employeeId: zod_1.z.string({
            required_error: messages.employeeIdRequired[lang] || messages.employeeIdRequired.en,
        }),
        allowanceType: zod_1.z.nativeEnum(client_1.AllowanceType, {
            required_error: messages.allowanceTypeRequired[lang] || messages.allowanceTypeRequired.en,
            invalid_type_error: messages.allowanceTypeInvalid[lang] || messages.allowanceTypeInvalid.en,
        }),
        allowanceSettingId: zod_1.z.string({
            required_error: messages.allowanceSettingIdRequired[lang] || messages.allowanceSettingIdRequired.en,
        }),
        paymentMethod: zod_1.z.nativeEnum(client_1.PaymentMethod, {
            required_error: messages.paymentMethodRequired[lang] || messages.paymentMethodRequired.en,
            invalid_type_error: messages.paymentMethodInvalid[lang] || messages.paymentMethodInvalid.en,
        }),
        assignDate: zod_1.z
            .string({
            required_error: messages.assignDateRequired[lang] || messages.assignDateRequired.en,
        })
            .refine((val) => !isNaN(Date.parse(val)), {
            message: messages.assignDateInvalid[lang] || messages.assignDateInvalid.en,
        }),
    });
};
exports.createAllowanceSchema = createAllowanceSchema;
const updateAllowanceSchema = (lang = "en") => {
    const messages = allowanceValidationMessages;
    return zod_1.z.object({
        allowanceType: zod_1.z
            .nativeEnum(client_1.AllowanceType, {
            invalid_type_error: messages.allowanceTypeInvalid[lang] || messages.allowanceTypeInvalid.en,
        })
            .optional(),
        allowanceSettingId: zod_1.z.string().optional(),
        paymentMethod: zod_1.z
            .nativeEnum(client_1.PaymentMethod, {
            invalid_type_error: messages.paymentMethodInvalid[lang] || messages.paymentMethodInvalid.en,
        })
            .optional(),
        assignDate: zod_1.z
            .string()
            .refine((val) => !isNaN(Date.parse(val)), {
            message: messages.assignDateInvalid[lang] || messages.assignDateInvalid.en,
        })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.updateAllowanceSchema = updateAllowanceSchema;
//# sourceMappingURL=allowance.validation.js.map