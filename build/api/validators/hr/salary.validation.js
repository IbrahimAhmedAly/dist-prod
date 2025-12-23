"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSalarySchema = void 0;
// src/schemas/salary.schema.ts
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    employeeIdRequired: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    ibanRequired: {
        en: "IBAN is required",
        ar: "رقم الآيبان مطلوب",
    },
    ibanInvalid: {
        en: "Invalid IBAN format",
        ar: "تنسيق رقم الآيبان غير صالح",
    },
    paymentMethodRequired: {
        en: "Payment method is required",
        ar: "طريقة الدفع مطلوبة",
    },
    paymentMethodInvalid: {
        en: "Invalid payment method",
        ar: "طريقة الدفع غير صالحة",
    },
    employeeNotFound: {
        en: "Employee not found",
        ar: "لم يتم العثور على الموظف",
    },
});
const createSalarySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string({
            required_error: getLocalizedMessage(messages.employeeIdRequired, lang),
        }),
        paymentMethod: zod_1.z.nativeEnum(client_1.PaymentMethod, {
            required_error: getLocalizedMessage(messages.paymentMethodRequired, lang),
            invalid_type_error: getLocalizedMessage(messages.paymentMethodInvalid, lang),
        }),
        iban: zod_1.z
            .string({
            required_error: getLocalizedMessage(messages.ibanRequired, lang),
        })
            .regex(/^[A-Z0-9]{4,34}$/, {
            message: getLocalizedMessage(messages.ibanInvalid, lang),
        }),
    });
};
exports.createSalarySchema = createSalarySchema;
//# sourceMappingURL=salary.validation.js.map