"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.supervisorListQuerySchema = exports.supervisorParamsSchema = exports.updateSupervisorSchema = exports.createSupervisorSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
// Helper function to get localized validation messages
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
// Create validation messages based on language
const createValidationMessages = (lang) => ({
    employeeIdRequired: getLocalizedMessage(messages_1.messages.supervisor.validation.employeeIdRequired, lang),
    invalidEmployeeId: getLocalizedMessage(messages_1.messages.supervisor.validation.invalidEmployeeId, lang),
    supervisorTypeIdRequired: getLocalizedMessage(messages_1.messages.supervisor.validation.supervisorTypeIdRequired, lang),
    invalidSupervisorTypeId: getLocalizedMessage(messages_1.messages.supervisor.validation.invalidSupervisorTypeId, lang),
    invalidNumberOfStudents: getLocalizedMessage(messages_1.messages.supervisor.validation.invalidNumberOfStudents, lang),
    invalidId: getLocalizedMessage(messages_1.messages.supervisor.validation.invalidId, lang),
});
// Schema for creating a supervisor
const createSupervisorSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().uuid({ message: messages.invalidEmployeeId }),
        supervisorTypeId: zod_1.z
            .string()
            .uuid({ message: messages.invalidSupervisorTypeId }),
        numberOfStudents: zod_1.z
            .number()
            .int()
            .nonnegative({ message: messages.invalidNumberOfStudents })
            .optional(),
    });
};
exports.createSupervisorSchema = createSupervisorSchema;
// Schema for updating a supervisor
const updateSupervisorSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z
            .string()
            .uuid({ message: messages.invalidEmployeeId })
            .optional(),
        supervisorTypeId: zod_1.z
            .string()
            .uuid({ message: messages.invalidSupervisorTypeId })
            .optional(),
        numberOfStudents: zod_1.z
            .number()
            .int()
            .nonnegative({ message: messages.invalidNumberOfStudents })
            .optional(),
        isActive: zod_1.z.boolean().optional(),
    });
};
exports.updateSupervisorSchema = updateSupervisorSchema;
// Schema for route params
const supervisorParamsSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        id: zod_1.z.string().uuid({ message: messages.invalidId }),
    });
};
exports.supervisorParamsSchema = supervisorParamsSchema;
// Schema for query parameters
const supervisorListQuerySchema = (lang = "en") => {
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
        employeeId: zod_1.z.string().uuid().optional(),
        supervisorTypeId: zod_1.z.string().uuid().optional(),
    })
        .strict();
};
exports.supervisorListQuerySchema = supervisorListQuerySchema;
//# sourceMappingURL=supervisor.validation.js.map