"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEcommerceProductsSchema = exports.getEcommerceCategoriesSchema = void 0;
const zod_1 = require("zod");
/**
 * Validation error messages in English
 */
const validationMessages = {
    invalidPage: "Page must be a positive number",
    invalidLimit: "Limit must be a positive number between 1 and 100",
    invalidOrderBy: "OrderBy must be a valid JSON object",
    invalidSortBy: "Sort field must be valid",
    invalidSortOrder: "Sort order must be either 'asc' or 'desc'",
};
/**
 * Create validation schema for getting categories
 */
const getEcommerceCategoriesSchema = () => {
    return zod_1.z.object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? parseInt(val, 10) : 1))
            .refine((val) => val > 0, {
            message: validationMessages.invalidPage,
        }),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? parseInt(val, 10) : 10))
            .refine((val) => val > 0 && val <= 100, {
            message: validationMessages.invalidLimit,
        }),
        search: zod_1.z.string().optional(),
        orderBy: zod_1.z
            .string()
            .optional()
            .refine((val) => {
            if (!val)
                return true;
            try {
                const parsed = JSON.parse(val);
                return (typeof parsed === "object" &&
                    Object.values(parsed).every((v) => v === "asc" || v === "desc"));
            }
            catch (_a) {
                return false;
            }
        }, {
            message: validationMessages.invalidOrderBy,
        }),
        lang: zod_1.z.string().optional(),
    });
};
exports.getEcommerceCategoriesSchema = getEcommerceCategoriesSchema;
/**
 * Create validation schema for getting products
 */
const getEcommerceProductsSchema = () => {
    return zod_1.z.object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? parseInt(val, 10) : 1))
            .refine((val) => val > 0, {
            message: validationMessages.invalidPage,
        }),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? parseInt(val, 10) : 10))
            .refine((val) => val > 0 && val <= 100, {
            message: validationMessages.invalidLimit,
        }),
        search: zod_1.z.string().optional(),
        categoryId: zod_1.z.string().optional(),
        sortBy: zod_1.z
            .string()
            .optional()
            .refine((val) => {
            if (!val)
                return true;
            // Add all valid sort fields from your Product model
            return [
                "name",
                "price",
                "createdAt",
                "discount",
                "updatedAt",
                "stock",
                "fees",
                "cost",
            ].includes(val);
        }, {
            message: validationMessages.invalidSortBy,
        }),
        sortOrder: zod_1.z
            .string()
            .optional()
            .refine((val) => {
            if (!val)
                return true;
            return ["asc", "desc"].includes(val);
        }, {
            message: validationMessages.invalidSortOrder,
        }),
        lang: zod_1.z.string().optional(),
    });
};
exports.getEcommerceProductsSchema = getEcommerceProductsSchema;
//# sourceMappingURL=ecommerce.validator.js.map