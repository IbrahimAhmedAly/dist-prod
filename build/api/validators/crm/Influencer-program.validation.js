"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateInfluencerProgramSchema = exports.createInfluencerProgramSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidInfluencerName: {
        en: "Influencer name is required",
        ar: "اسم المؤثر مطلوب",
    },
    invalidCouponCode: {
        en: "Coupon code is required",
        ar: "رمز الكوبون مطلوب",
    },
    invalidCouponPercentage: {
        en: "Coupon percentage must be between 0 and 100",
        ar: "يجب أن تكون نسبة الكوبون بين 0 و 100",
    },
    invalidRevenueSharePercentage: {
        en: "Revenue share percentage must be between 0 and 100",
        ar: "يجب أن تكون نسبة مشاركة الإيرادات بين 0 و 100",
    },
});
const createInfluencerProgramSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        influencerName: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidInfluencerName, lang),
        }),
        couponCode: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidCouponCode, lang),
        }),
        couponPercentage: zod_1.z
            .number()
            .min(0, {
            message: getLocalizedMessage(messages.invalidCouponPercentage, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.invalidCouponPercentage, lang),
        }),
        revenueSharePercentage: zod_1.z
            .number()
            .min(0, {
            message: getLocalizedMessage(messages.invalidRevenueSharePercentage, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.invalidRevenueSharePercentage, lang),
        }),
    });
};
exports.createInfluencerProgramSchema = createInfluencerProgramSchema;
const updateInfluencerProgramSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        influencerName: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidInfluencerName, lang),
        })
            .optional(),
        couponCode: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidCouponCode, lang),
        })
            .optional(),
        couponPercentage: zod_1.z
            .number()
            .min(0, {
            message: getLocalizedMessage(messages.invalidCouponPercentage, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.invalidCouponPercentage, lang),
        })
            .optional(),
        revenueSharePercentage: zod_1.z
            .number()
            .min(0, {
            message: getLocalizedMessage(messages.invalidRevenueSharePercentage, lang),
        })
            .max(100, {
            message: getLocalizedMessage(messages.invalidRevenueSharePercentage, lang),
        })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.updateInfluencerProgramSchema = updateInfluencerProgramSchema;
//# sourceMappingURL=Influencer-program.validation.js.map