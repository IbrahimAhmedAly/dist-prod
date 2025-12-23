"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLeadSourceSchema = exports.createLeadSourceSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidNameEn: {
        en: "English name is required",
        ar: "الاسم باللغة الإنجليزية مطلوب",
    },
    invalidNameAr: {
        en: "Arabic name is required",
        ar: "الاسم باللغة العربية مطلوب",
    },
});
const createLeadSourceSchema = (lang = "en") => {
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
exports.createLeadSourceSchema = createLeadSourceSchema;
const updateLeadSourceSchema = (lang = "en") => {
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
exports.updateLeadSourceSchema = updateLeadSourceSchema;
//# sourceMappingURL=leadsources.validation.js.map