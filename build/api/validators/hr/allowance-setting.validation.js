"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAllowanceSettingSchema = exports.createAllowanceSettingSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: {
        en: "Name is required",
        ar: "الاسم مطلوب",
    },
    nameMaxLength: {
        en: "Name cannot exceed 100 characters",
        ar: "لا يمكن أن يتجاوز الاسم 100 حرف",
    },
    feesRequired: {
        en: "Fees amount is required",
        ar: "مبلغ الرسوم مطلوب",
    },
    feesPositive: {
        en: "Fees amount must be positive",
        ar: "يجب أن يكون مبلغ الرسوم موجبًا",
    },
    descriptionMaxLength: {
        en: "Description cannot exceed 500 characters",
        ar: "لا يمكن أن يتجاوز الوصف 500 حرف",
    },
});
const createAllowanceSettingSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z
            .string({
            required_error: getLocalizedMessage(messages.nameRequired, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameMaxLength, lang),
        }),
        fees: zod_1.z
            .number({
            required_error: getLocalizedMessage(messages.feesRequired, lang),
        })
            .positive({
            message: getLocalizedMessage(messages.feesPositive, lang),
        }),
        description: zod_1.z
            .string()
            .max(500, {
            message: getLocalizedMessage(messages.descriptionMaxLength, lang),
        })
            .optional(),
    });
};
exports.createAllowanceSettingSchema = createAllowanceSettingSchema;
const updateAllowanceSettingSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z
            .string({
            required_error: getLocalizedMessage(messages.nameRequired, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.nameMaxLength, lang),
        })
            .optional(),
        fees: zod_1.z
            .number({
            required_error: getLocalizedMessage(messages.feesRequired, lang),
        })
            .positive({
            message: getLocalizedMessage(messages.feesPositive, lang),
        })
            .optional(),
        description: zod_1.z
            .string()
            .max(500, {
            message: getLocalizedMessage(messages.descriptionMaxLength, lang),
        })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.updateAllowanceSettingSchema = updateAllowanceSettingSchema;
//# sourceMappingURL=allowance-setting.validation.js.map