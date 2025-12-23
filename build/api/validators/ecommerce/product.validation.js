"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductSchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
const product_entity_1 = require("@/domain/entities/ecommerce/product.entity");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.products.validation.nameRequired, lang),
    typeRequired: getLocalizedMessage(messages_1.messages.products.validation.typeRequired, lang),
    invalidType: getLocalizedMessage(messages_1.messages.products.validation.invalidType, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.products.validation.languageIdRequired, lang),
    translationNameRequired: getLocalizedMessage(messages_1.messages.products.validation.translationNameRequired, lang),
    englishInTranslations: getLocalizedMessage(messages_1.messages.products.errors.englishInTranslations, lang),
});
// Base schema for common fields across all product types
const createBaseProductSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string({
            required_error: messages.nameRequired,
        }),
        type: zod_1.z.nativeEnum(product_entity_1.ProductType, {
            required_error: messages.typeRequired,
            invalid_type_error: messages.invalidType,
        }),
        price: zod_1.z.number().optional().nullable(),
        discount: zod_1.z.number().optional().nullable(),
        description: zod_1.z.string().optional().nullable(),
        addOnGroup: zod_1.z.boolean().optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
// Schema for translation objects
const createTranslationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        languageId: zod_1.z.string({
            required_error: messages.languageIdRequired,
        }),
        name: zod_1.z.string({
            required_error: messages.translationNameRequired,
        }),
        description: zod_1.z.string().optional().nullable(),
        features: zod_1.z.string().optional().nullable(),
    });
};
// Schema for image objects
const createImageSchema = () => {
    return zod_1.z.object({
        image: zod_1.z.string(),
    });
};
// Schema for video objects
const createVideoSchema = () => {
    return zod_1.z.object({
        name: zod_1.z.string(),
        url: zod_1.z.string(),
        duration: zod_1.z.string(),
    });
};
const createVariantAttributeSchema = () => {
    return zod_1.z.object({
        variantAttributeId: zod_1.z.string(),
    });
};
const createVariantCombinationSchema = () => {
    return zod_1.z.object({
        attributes: zod_1.z
            .array(createVariantAttributeSchema())
            // Ensure at least one attribute is provided
            .min(1, "At least one attribute must be selected for each variant combination"),
        stock: zod_1.z.number().int().min(0),
        amount: zod_1.z.number().int().min(0),
        cost: zod_1.z.number().optional().nullable(),
        price: zod_1.z.number().optional().nullable(),
    });
};
// Physical product schema
const createPhysicalProductSchema = (lang) => {
    // Create the base schema without refinement first
    const baseSchema = createBaseProductSchema(lang).extend({
        type: zod_1.z.literal(product_entity_1.ProductType.PHYSICAL),
        categoryId: zod_1.z.string().optional().nullable(),
        stock: zod_1.z.number().int().optional().nullable(),
        sku: zod_1.z.string().optional().nullable(),
        hasVariants: zod_1.z.boolean().optional().nullable(),
        variantId: zod_1.z.string().optional().nullable(),
        availableForDelivery: zod_1.z.boolean().optional().nullable(),
        images: zod_1.z.array(createImageSchema()).optional(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
        // Add variant combinations validation
        variantCombinations: zod_1.z.array(createVariantCombinationSchema()).optional(),
    });
    return baseSchema;
};
// Digital product schema
const createDigitalProductSchema = (lang) => {
    return createBaseProductSchema(lang).extend({
        type: zod_1.z.literal(product_entity_1.ProductType.DIGITAL),
        subjectId: zod_1.z.string().optional().nullable(),
        grade: zod_1.z.array(zod_1.z.number()).optional().nullable(),
        numberOfVideos: zod_1.z.number().optional().nullable(),
        videos: zod_1.z.array(createVideoSchema()).optional(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
// Service product schema
const createServiceProductSchema = (lang) => {
    return createBaseProductSchema(lang).extend({
        type: zod_1.z.literal(product_entity_1.ProductType.SERVICE),
        cost: zod_1.z.number().optional().nullable(),
        fees: zod_1.z.number().optional().nullable(),
        withQty: zod_1.z.boolean().optional().nullable(),
        qty: zod_1.z.number().optional().nullable(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
// Package product schema
const createPackageProductSchema = (lang) => {
    return createBaseProductSchema(lang).extend({
        type: zod_1.z.literal(product_entity_1.ProductType.PACKAGE),
        subjects: zod_1.z.array(zod_1.z.string()).optional().nullable(),
        grades: zod_1.z.array(zod_1.z.number()).optional().nullable(),
        features: zod_1.z.string().optional().nullable(),
        packageImage: zod_1.z.string().optional().nullable(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    });
};
// Create product - discriminated union based on type field
const createProductSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    const physicalSchema = createPhysicalProductSchema(lang);
    return (zod_1.z
        .discriminatedUnion("type", [
        physicalSchema,
        createDigitalProductSchema(lang),
        createServiceProductSchema(lang),
        createPackageProductSchema(lang),
    ])
        // Add refinements after creating the discriminated union
        .superRefine((data, ctx) => {
        // Validate translations for all product types
        if (!(0, translationValidators_1.hasNoEnglishTranslations)(data.translations)) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: messages.englishInTranslations,
                path: ["translations"],
            });
        }
        // Validate variant combinations for physical products
        if (data.type === product_entity_1.ProductType.PHYSICAL && data.hasVariants === true) {
            if (!data.variantCombinations ||
                data.variantCombinations.length === 0) {
                ctx.addIssue({
                    code: zod_1.z.ZodIssueCode.custom,
                    message: "Variant combinations are required when hasVariants is true",
                    path: ["variantCombinations"],
                });
            }
        }
    }));
};
exports.createProductSchema = createProductSchema;
// Update product - same as create but all fields optional
const updateProductSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    // For update operations, we need to keep type as required for discriminated unions
    const physicalUpdateSchema = createPhysicalProductSchema(lang)
        .extend({
        // Ensure type remains required for the discriminated union
        type: zod_1.z.literal(product_entity_1.ProductType.PHYSICAL),
    })
        .partial({
        // Make everything except type optional
        name: true,
        price: true,
        discount: true,
        description: true,
        addOnGroup: true,
        isActive: true,
        categoryId: true,
        stock: true,
        sku: true,
        hasVariants: true,
        variantId: true,
        availableForDelivery: true,
        images: true,
        translations: true,
        variantCombinations: true,
    });
    const digitalUpdateSchema = createDigitalProductSchema(lang)
        .extend({
        type: zod_1.z.literal(product_entity_1.ProductType.DIGITAL),
    })
        .partial({
        name: true,
        price: true,
        discount: true,
        description: true,
        addOnGroup: true,
        isActive: true,
        subjectId: true,
        grade: true,
        numberOfVideos: true,
        videos: true,
        translations: true,
    });
    const serviceUpdateSchema = createServiceProductSchema(lang)
        .extend({
        type: zod_1.z.literal(product_entity_1.ProductType.SERVICE),
    })
        .partial({
        name: true,
        price: true,
        discount: true,
        description: true,
        addOnGroup: true,
        isActive: true,
        cost: true,
        fees: true,
        withQty: true,
        qty: true,
        translations: true,
    });
    const packageUpdateSchema = createPackageProductSchema(lang)
        .extend({
        type: zod_1.z.literal(product_entity_1.ProductType.PACKAGE),
    })
        .partial({
        name: true,
        price: true,
        discount: true,
        description: true,
        addOnGroup: true,
        isActive: true,
        subjects: true,
        grades: true,
        features: true,
        packageImage: true,
        translations: true,
    });
    return zod_1.z
        .discriminatedUnion("type", [
        physicalUpdateSchema,
        digitalUpdateSchema,
        serviceUpdateSchema,
        packageUpdateSchema,
    ])
        .superRefine((data, ctx) => {
        // Validate translations for all product types
        if (data.translations && !(0, translationValidators_1.hasNoEnglishTranslations)(data.translations)) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: messages.englishInTranslations,
                path: ["translations"],
            });
        }
        // Validate variant combinations for physical products
        if (data.type === product_entity_1.ProductType.PHYSICAL && data.hasVariants === true) {
            if (!data.variantCombinations ||
                data.variantCombinations.length === 0) {
                ctx.addIssue({
                    code: zod_1.z.ZodIssueCode.custom,
                    message: "Variant combinations are required when hasVariants is true",
                    path: ["variantCombinations"],
                });
            }
        }
    });
};
exports.updateProductSchema = updateProductSchema;
//# sourceMappingURL=product.validation.js.map