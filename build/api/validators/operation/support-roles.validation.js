"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSupportRoleSchema = exports.createSupportRoleSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// ========================
// SUPPORT ROLES VALIDATION
// ========================
const createSupportRoleValidationMessages = (lang) => ({
    invalidNameEn: {
        en: "English name is required",
        ar: "الاسم الإنجليزي مطلوب",
    },
    invalidNameAr: {
        en: "Arabic name is required",
        ar: "الاسم العربي مطلوب",
    },
    invalidDescription: {
        en: "Description must be a string",
        ar: "يجب أن يكون الوصف نصاً",
    },
});
const createSupportRoleSchema = (lang = "en") => {
    const messages = createSupportRoleValidationMessages(lang);
    return zod_1.z.object({
        nameEn: zod_1.z.string().min(1, {
            message: getLocalizedMessage(messages.invalidNameEn, lang),
        }),
        nameAr: zod_1.z.string().min(1, {
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        }),
        description: zod_1.z.string().optional(),
    });
};
exports.createSupportRoleSchema = createSupportRoleSchema;
const updateSupportRoleSchema = (lang = "en") => {
    const messages = createSupportRoleValidationMessages(lang);
    return zod_1.z.object({
        nameEn: zod_1.z
            .string()
            .min(1, {
            message: getLocalizedMessage(messages.invalidNameEn, lang),
        })
            .optional(),
        nameAr: zod_1.z
            .string()
            .min(1, {
            message: getLocalizedMessage(messages.invalidNameAr, lang),
        })
            .optional(),
        description: zod_1.z.string().optional(),
    });
};
exports.updateSupportRoleSchema = updateSupportRoleSchema;
//# sourceMappingURL=support-roles.validation.js.map