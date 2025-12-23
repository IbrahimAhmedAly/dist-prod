"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateFacilitySchema = exports.createFacilitySchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
const facility_plan_enum_1 = require("@/domain/enums/facility-plan.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    typeRequired: getLocalizedMessage(messages_1.messages.facilities.validation.typeRequired, lang),
    planRequired: getLocalizedMessage(messages_1.messages.facilities.validation.planRequired, lang),
    scheduledTimeRequired: getLocalizedMessage(messages_1.messages.facilities.validation.scheduledTimeRequired, lang),
    branchesRequired: getLocalizedMessage(messages_1.messages.facilities.validation.branchesRequired, lang),
    languageIdRequired: getLocalizedMessage(messages_1.messages.facilities.validation.languageIdRequired, lang),
    translationTypeRequired: getLocalizedMessage(messages_1.messages.facilities.validation.translationTypeRequired, lang),
    englishInTranslations: getLocalizedMessage(messages_1.messages.facilities.errors.englishInTranslations, lang),
});
const createTranslationSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        languageId: zod_1.z.string({
            required_error: messages.languageIdRequired,
        }),
        type: zod_1.z.string({
            required_error: messages.translationTypeRequired,
        }),
    });
};
const createFacilitySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        type: zod_1.z.string({
            required_error: messages.typeRequired,
        }),
        plan: zod_1.z.nativeEnum(facility_plan_enum_1.FacilityPlan, {
            required_error: messages.planRequired,
            invalid_type_error: messages.planRequired,
        }),
        scheduledTime: zod_1.z.string({
            required_error: messages.scheduledTimeRequired,
        }),
        isActive: zod_1.z.boolean().optional(),
        branchIds: zod_1.z.array(zod_1.z.string().uuid()).min(1, {
            message: messages.branchesRequired,
        }),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    })
        .refine((data) => (0, translationValidators_1.hasNoEnglishTranslations)(data.translations), {
        message: createValidationMessages(lang).englishInTranslations,
        path: ["translations"],
    });
};
exports.createFacilitySchema = createFacilitySchema;
const updateFacilitySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        type: zod_1.z.string().optional(),
        plan: zod_1.z.nativeEnum(facility_plan_enum_1.FacilityPlan).optional(),
        scheduledTime: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
        branchIds: zod_1.z.array(zod_1.z.string().uuid()).optional(),
        translations: zod_1.z.array(createTranslationSchema(lang)).optional(),
    })
        .refine((data) => (0, translationValidators_1.hasNoEnglishTranslations)(data.translations), {
        message: createValidationMessages(lang).englishInTranslations,
        path: ["translations"],
    });
};
exports.updateFacilitySchema = updateFacilitySchema;
//# sourceMappingURL=facility.validation.js.map