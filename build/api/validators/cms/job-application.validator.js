"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateJobApplicationSchema = exports.createJobApplicationSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    firstNameRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.firstNameRequired, lang),
    lastNameRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.lastNameRequired, lang),
    jobTitleRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.jobTitleRequired, lang),
    positionRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.positionRequired, lang),
    phoneRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.phoneRequired, lang),
    emailRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.emailRequired, lang),
    invalidEmail: getLocalizedMessage(messages_1.messages.jobApplication.validation.invalidEmail, lang),
    cvRequired: getLocalizedMessage(messages_1.messages.jobApplication.validation.cvRequired, lang),
});
const jobApplicationSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        firstName: zod_1.z
            .string({
            required_error: validationMessages.firstNameRequired,
        })
            .min(1, validationMessages.firstNameRequired),
        lastName: zod_1.z
            .string({
            required_error: validationMessages.lastNameRequired,
        })
            .min(1, validationMessages.lastNameRequired),
        jobTitle: zod_1.z
            .string({
            required_error: validationMessages.jobTitleRequired,
        })
            .min(1, validationMessages.jobTitleRequired),
        positionId: zod_1.z
            .string({
            required_error: validationMessages.positionRequired,
        })
            .uuid(),
        phone: zod_1.z
            .string({
            required_error: validationMessages.phoneRequired,
        })
            .min(1, validationMessages.phoneRequired),
        email: zod_1.z
            .string({
            required_error: validationMessages.emailRequired,
        })
            .email(validationMessages.invalidEmail),
        cv: zod_1.z
            .string({
            required_error: validationMessages.cvRequired,
        })
            .min(1, validationMessages.cvRequired),
    });
};
exports.createJobApplicationSchema = jobApplicationSchema;
const updateJobApplicationSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        firstName: zod_1.z
            .string()
            .min(1, validationMessages.firstNameRequired)
            .optional(),
        lastName: zod_1.z.string().min(1, validationMessages.lastNameRequired).optional(),
        jobTitle: zod_1.z.string().min(1, validationMessages.jobTitleRequired).optional(),
        positionId: zod_1.z.string().uuid().optional(),
        phone: zod_1.z.string().min(1, validationMessages.phoneRequired).optional(),
        email: zod_1.z.string().email(validationMessages.invalidEmail).optional(),
        cv: zod_1.z.string().min(1, validationMessages.cvRequired).optional(),
    });
};
exports.updateJobApplicationSchema = updateJobApplicationSchema;
//# sourceMappingURL=job-application.validator.js.map