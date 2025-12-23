"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userListQuerySchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const user_type_enum_1 = require("@/domain/enums/user-type.enum");
const platform_enum_1 = require("@/domain/enums/platform.enum");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidUserType: getLocalizedMessage(messages_1.messages.users.validation.invalidUserType, lang),
    invalidPlatform: getLocalizedMessage(messages_1.messages.users.validation.invalidPlatform, lang),
});
const userListQuerySchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z
        .object({
        page: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 1)),
        limit: zod_1.z
            .string()
            .optional()
            .transform((val) => (val ? Number(val) : 10)),
        search: zod_1.z.string().optional(),
        userTypes: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (!val)
                return undefined;
            // Split the comma-separated string into an array
            const types = val.split(",");
            // Filter valid UserType values
            const validTypes = types.filter((type) => Object.values(user_type_enum_1.UserType).includes(type));
            return validTypes.length > 0 ? validTypes : undefined;
        }),
        platforms: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (!val)
                return undefined;
            // Split the comma-separated string into an array
            const platforms = val.split(",");
            // Filter valid Platform values
            const validPlatforms = platforms.filter((platform) => Object.values(platform_enum_1.PlatformType).includes(platform));
            return validPlatforms.length > 0 ? validPlatforms : undefined;
        }),
        isActive: zod_1.z
            .string()
            .optional()
            .transform((val) => {
            if (val === "true")
                return true;
            if (val === "false")
                return false;
            return undefined;
        }),
    })
        .strict();
};
exports.userListQuerySchema = userListQuerySchema;
//# sourceMappingURL=user.validator.js.map