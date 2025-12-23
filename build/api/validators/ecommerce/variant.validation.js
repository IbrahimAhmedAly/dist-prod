"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVariantSchema = exports.createVariantSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    categoryIdRequired: getLocalizedMessage(messages_1.messages.variants.validation.categoryIdRequired, lang),
    variantTypesRequired: getLocalizedMessage(messages_1.messages.variants.validation.variantTypesRequired, lang),
    attributesRequired: getLocalizedMessage(messages_1.messages.variants.validation.attributesRequired, lang),
    attributeTypeRequired: getLocalizedMessage(messages_1.messages.variants.validation.attributeTypeRequired, lang),
    attributeNameRequired: getLocalizedMessage(messages_1.messages.variants.validation.attributeNameRequired, lang),
    attributeNameArRequired: getLocalizedMessage(messages_1.messages.variants.validation.attributeNameArRequired, lang),
    colorCodeRequired: getLocalizedMessage(messages_1.messages.variants.validation.colorCodeRequired, lang),
});
const createVariantAttributeSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        type: zod_1.z.string({
            required_error: messages.attributeTypeRequired,
        }),
        name: zod_1.z.string({
            required_error: messages.attributeNameRequired,
        }),
        nameAr: zod_1.z.string({
            required_error: messages.attributeNameArRequired,
        }),
        colorCode: zod_1.z.string().optional().nullable(),
    })
        .refine((data) => !(data.type === "color" && !data.colorCode), {
        message: messages.colorCodeRequired,
        path: ["colorCode"],
    });
};
const createVariantSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        categoryId: zod_1.z.string({
            required_error: messages.categoryIdRequired,
        }),
        variantTypes: zod_1.z
            .array(zod_1.z.string(), {
            required_error: messages.variantTypesRequired,
        })
            .min(1),
        isActive: zod_1.z.boolean().optional(),
        attributes: zod_1.z
            .array(createVariantAttributeSchema(lang), {
            required_error: messages.attributesRequired,
        })
            .min(1),
    });
};
exports.createVariantSchema = createVariantSchema;
const updateVariantSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        categoryId: zod_1.z.string().optional(),
        variantTypes: zod_1.z.array(zod_1.z.string()).optional(),
        isActive: zod_1.z.boolean().optional(),
        attributes: zod_1.z.array(createVariantAttributeSchema(lang)).optional(),
    });
};
exports.updateVariantSchema = updateVariantSchema;
//# sourceMappingURL=variant.validation.js.map