"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rehireEmployeeSchema = exports.terminateEmployeeSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    employeeIdRequired: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    terminationDateRequired: {
        en: "Termination date is required",
        ar: "تاريخ إنهاء الخدمة مطلوب",
    },
    terminationDateInvalid: {
        en: "Invalid termination date format",
        ar: "تنسيق تاريخ إنهاء الخدمة غير صالح",
    },
    terminationDateFuture: {
        en: "Termination date cannot be in the future",
        ar: "لا يمكن أن يكون تاريخ إنهاء الخدمة في المستقبل",
    },
    employeeNotFound: {
        en: "Employee not found",
        ar: "لم يتم العثور على الموظف",
    },
    employeeAlreadyTerminated: {
        en: "Employee is already terminated",
        ar: "تم إنهاء خدمة الموظف مسبقاً",
    },
});
const terminateEmployeeSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string({
            required_error: getLocalizedMessage(messages.employeeIdRequired, lang),
        }),
        terminationDate: zod_1.z
            .string({
            required_error: getLocalizedMessage(messages.terminationDateRequired, lang),
        })
            .refine((val) => !isNaN(Date.parse(val)), {
            message: getLocalizedMessage(messages.terminationDateInvalid, lang),
        })
            .transform((val) => new Date(val))
            .refine((date) => date <= new Date(), {
            message: getLocalizedMessage(messages.terminationDateFuture, lang),
        }),
    });
};
exports.terminateEmployeeSchema = terminateEmployeeSchema;
const rehireEmployeeSchema = (lang = "en") => {
    const messages = {
        employeeIdRequired: {
            en: "Employee ID is required",
            ar: "معرف الموظف مطلوب",
        },
        rehireDateRequired: {
            en: "Rehire date is required",
            ar: "تاريخ إعادة التوظيف مطلوب",
        },
        rehireDateInvalid: {
            en: "Invalid rehire date format",
            ar: "تنسيق تاريخ إعادة التوظيف غير صالح",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "لم يتم العثور على الموظف",
        },
        employeeNotTerminated: {
            en: "Employee is not terminated",
            ar: "لم يتم إنهاء خدمة الموظف",
        },
    };
    return zod_1.z.object({
        employeeId: zod_1.z.string({
            required_error: getLocalizedMessage(messages.employeeIdRequired, lang),
        }),
        rehireDate: zod_1.z
            .string({
            required_error: getLocalizedMessage(messages.rehireDateRequired, lang),
        })
            .refine((val) => !isNaN(Date.parse(val)), {
            message: getLocalizedMessage(messages.rehireDateInvalid, lang),
        })
            .transform((val) => new Date(val)),
    });
};
exports.rehireEmployeeSchema = rehireEmployeeSchema;
//# sourceMappingURL=employee-terminate.validation.js.map