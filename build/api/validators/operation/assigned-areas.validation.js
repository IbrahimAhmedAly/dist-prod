"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAssignedAreaSchema = exports.createAssignedAreaSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// ========================
// ASSIGNED AREAS VALIDATION
// ========================
const createAssignedAreaValidationMessages = (lang) => ({
    invalidNameEn: {
        en: "English name is required",
        ar: "الاسم الإنجليزي مطلوب",
    },
    invalidNameAr: {
        en: "Arabic name is required",
        ar: "الاسم العربي مطلوب",
    },
});
const createAssignedAreaSchema = (lang = "en") => {
    const messages = createAssignedAreaValidationMessages(lang);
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
exports.createAssignedAreaSchema = createAssignedAreaSchema;
const updateAssignedAreaSchema = (lang = "en") => {
    const messages = createAssignedAreaValidationMessages(lang);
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
exports.updateAssignedAreaSchema = updateAssignedAreaSchema;
//# sourceMappingURL=assigned-areas.validation.js.map