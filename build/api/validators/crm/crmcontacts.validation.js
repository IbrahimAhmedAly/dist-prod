"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateContactSchema = exports.createContactSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidClientName: {
        en: "Client name is required",
        ar: "اسم العميل مطلوب",
    },
    invalidClientPhone: {
        en: "Client phone is required and must be valid",
        ar: "رقم هاتف العميل مطلوب ويجب أن يكون صالحاً",
    },
    invalidClientEmail: {
        en: "Valid email address is required",
        ar: "عنوان بريد إلكتروني صالح مطلوب",
    },
    invalidStatus: {
        en: "Invalid status value",
        ar: "قيمة الحالة غير صالحة",
    },
    invalidFileKey: {
        en: "Invalid file key format",
        ar: "تنسيق مفتاح الملف غير صالح",
    },
});
const createContactSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        clientName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidClientName, lang),
        }),
        clientPhone: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidClientPhone, lang),
        }),
        clientEmail: zod_1.z.string().email({
            message: getLocalizedMessage(messages.invalidClientEmail, lang),
        }),
        fileUploadKey: zod_1.z.string().optional(),
    });
};
exports.createContactSchema = createContactSchema;
const updateContactSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        clientName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidClientName, lang),
        })
            .optional(),
        clientPhone: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidClientPhone, lang),
        })
            .optional(),
        clientEmail: zod_1.z
            .string()
            .email({
            message: getLocalizedMessage(messages.invalidClientEmail, lang),
        })
            .optional(),
        fileUploadKey: zod_1.z.string().optional().nullable(),
    });
};
exports.updateContactSchema = updateContactSchema;
//# sourceMappingURL=crmcontacts.validation.js.map