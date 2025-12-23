"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAdminUserSchema = exports.createAdminUserSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    nameRequired: getLocalizedMessage(messages_1.messages.adminUsers.validation.nameRequired, lang),
    emailRequired: getLocalizedMessage(messages_1.messages.adminUsers.validation.emailRequired, lang),
    emailInvalid: getLocalizedMessage(messages_1.messages.adminUsers.validation.emailInvalid, lang),
    passwordRequired: getLocalizedMessage(messages_1.messages.adminUsers.validation.passwordRequired, lang),
    passwordMinLength: getLocalizedMessage(messages_1.messages.adminUsers.validation.passwordMinLength, lang),
    phoneNumberRequired: getLocalizedMessage(messages_1.messages.adminUsers.validation.phoneNumberRequired, lang),
    roleIdRequired: getLocalizedMessage(messages_1.messages.adminUsers.validation.roleIdRequired, lang),
});
const createAdminUserSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string({
            required_error: messages.nameRequired,
        }),
        email: zod_1.z
            .string({
            required_error: messages.emailRequired,
        })
            .email(messages.emailInvalid),
        password: zod_1.z
            .string({
            required_error: messages.passwordRequired,
        })
            .min(6, messages.passwordMinLength),
        phoneNumber: zod_1.z.string({
            required_error: messages.phoneNumberRequired,
        }),
        roleId: zod_1.z.string({
            required_error: messages.roleIdRequired,
        }),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.createAdminUserSchema = createAdminUserSchema;
const updateAdminUserSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        name: zod_1.z.string().optional(),
        email: zod_1.z.string().email(messages.emailInvalid).optional(),
        password: zod_1.z.string().min(6, messages.passwordMinLength).optional(),
        phoneNumber: zod_1.z.string().optional(),
        roleId: zod_1.z.string().optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.updateAdminUserSchema = updateAdminUserSchema;
//# sourceMappingURL=admin-user.validation.js.map