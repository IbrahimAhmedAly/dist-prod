"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupSettingsListQuerySchema = exports.groupSettingsParamsSchema = exports.updateEntertainmentGroupSettingsSchema = exports.createEntertainmentGroupSettingsSchema = exports.updateEducationGroupSettingsSchema = exports.createEducationGroupSettingsSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    hallIdRequired: getLocalizedMessage(messages_1.messages.groupSettings.validation.hallIdRequired, lang),
    invalidHallId: getLocalizedMessage(messages_1.messages.groupSettings.validation.invalidHallId, lang),
    groupCapacityRequired: getLocalizedMessage(messages_1.messages.groupSettings.validation.groupCapacityRequired, lang),
    invalidGroupCapacity: getLocalizedMessage(messages_1.messages.groupSettings.validation.invalidGroupCapacity, lang),
    firstSubGroupRequired: getLocalizedMessage(messages_1.messages.groupSettings.validation.firstSubGroupRequired, lang),
    invalidFirstSubGroup: getLocalizedMessage(messages_1.messages.groupSettings.validation.invalidFirstSubGroup, lang),
    secondSubGroupRequired: getLocalizedMessage(messages_1.messages.groupSettings.validation.secondSubGroupRequired, lang),
    invalidSecondSubGroup: getLocalizedMessage(messages_1.messages.groupSettings.validation.invalidSecondSubGroup, lang),
    supervisorSpanRequired: getLocalizedMessage(messages_1.messages.groupSettings.validation.supervisorSpanRequired, lang),
    invalidSupervisorSpan: getLocalizedMessage(messages_1.messages.groupSettings.validation.invalidSupervisorSpan, lang),
    invalidId: getLocalizedMessage(messages_1.messages.groupSettings.validation.invalidId, lang),
    subGroupsExceedCapacity: getLocalizedMessage(messages_1.messages.groupSettings.validation.subGroupsExceedCapacity, lang),
});
const createEducationGroupSettingsSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z
        .object({
        hallId: zod_1.z.string().uuid({ message: validationMessages.invalidHallId }),
        groupCapacity: zod_1.z
            .number({ required_error: validationMessages.groupCapacityRequired })
            .int()
            .positive({ message: validationMessages.invalidGroupCapacity }),
        firstSubGroup: zod_1.z
            .number({ required_error: validationMessages.firstSubGroupRequired })
            .int()
            .positive({ message: validationMessages.invalidFirstSubGroup }),
        secondSubGroup: zod_1.z
            .number({ required_error: validationMessages.secondSubGroupRequired })
            .int()
            .positive({ message: validationMessages.invalidSecondSubGroup }),
    })
        .refine((data) => data.firstSubGroup + data.secondSubGroup <= data.groupCapacity, {
        message: validationMessages.subGroupsExceedCapacity,
        path: ["secondSubGroup"],
    });
};
exports.createEducationGroupSettingsSchema = createEducationGroupSettingsSchema;
const updateEducationGroupSettingsSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z
        .object({
        hallId: zod_1.z
            .string()
            .uuid({ message: validationMessages.invalidHallId })
            .optional(),
        groupCapacity: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidGroupCapacity })
            .optional(),
        firstSubGroup: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidFirstSubGroup })
            .optional(),
        secondSubGroup: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidSecondSubGroup })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
    })
        .refine((data) => {
        // Only apply this validation if all three fields are present
        if (data.groupCapacity !== undefined &&
            data.firstSubGroup !== undefined &&
            data.secondSubGroup !== undefined) {
            return data.firstSubGroup + data.secondSubGroup <= data.groupCapacity;
        }
        return true;
    }, {
        message: validationMessages.subGroupsExceedCapacity,
        path: ["secondSubGroup"],
    });
};
exports.updateEducationGroupSettingsSchema = updateEducationGroupSettingsSchema;
const createEntertainmentGroupSettingsSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z
        .object({
        hallId: zod_1.z.string().uuid({ message: validationMessages.invalidHallId }),
        groupCapacity: zod_1.z
            .number({ required_error: validationMessages.groupCapacityRequired })
            .int()
            .positive({ message: validationMessages.invalidGroupCapacity }),
        firstSubGroup: zod_1.z
            .number({ required_error: validationMessages.firstSubGroupRequired })
            .int()
            .positive({ message: validationMessages.invalidFirstSubGroup }),
        secondSubGroup: zod_1.z
            .number({ required_error: validationMessages.secondSubGroupRequired })
            .int()
            .positive({ message: validationMessages.invalidSecondSubGroup }),
        supervisorSpan: zod_1.z
            .number({ required_error: validationMessages.supervisorSpanRequired })
            .int()
            .positive({ message: validationMessages.invalidSupervisorSpan }),
    })
        .refine((data) => data.firstSubGroup + data.secondSubGroup <= data.groupCapacity, {
        message: validationMessages.subGroupsExceedCapacity,
        path: ["secondSubGroup"],
    });
};
exports.createEntertainmentGroupSettingsSchema = createEntertainmentGroupSettingsSchema;
const updateEntertainmentGroupSettingsSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z
        .object({
        hallId: zod_1.z
            .string()
            .uuid({ message: validationMessages.invalidHallId })
            .optional(),
        groupCapacity: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidGroupCapacity })
            .optional(),
        firstSubGroup: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidFirstSubGroup })
            .optional(),
        secondSubGroup: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidSecondSubGroup })
            .optional(),
        supervisorSpan: zod_1.z
            .number()
            .int()
            .positive({ message: validationMessages.invalidSupervisorSpan })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
    })
        .refine((data) => {
        // Only apply this validation if all three fields are present
        if (data.groupCapacity !== undefined &&
            data.firstSubGroup !== undefined &&
            data.secondSubGroup !== undefined) {
            return data.firstSubGroup + data.secondSubGroup <= data.groupCapacity;
        }
        return true;
    }, {
        message: validationMessages.subGroupsExceedCapacity,
        path: ["secondSubGroup"],
    });
};
exports.updateEntertainmentGroupSettingsSchema = updateEntertainmentGroupSettingsSchema;
// Schema for route params
const groupSettingsParamsSchema = (lang = "en") => {
    const validationMessages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().uuid({ message: validationMessages.invalidId }),
    });
};
exports.groupSettingsParamsSchema = groupSettingsParamsSchema;
// Schema for query parameters
const groupSettingsListQuerySchema = (lang = "en") => {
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
        // Additional filters specific to group settings
        hallId: zod_1.z.string().uuid().optional(),
    })
        .strict();
};
exports.groupSettingsListQuerySchema = groupSettingsListQuerySchema;
//# sourceMappingURL=group-settings.validation.js.map