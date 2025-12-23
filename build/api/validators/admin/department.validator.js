"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDepartmentSchema = exports.createDepartmentSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const createValidationMessage = (message) => JSON.stringify(message);
exports.createDepartmentSchema = zod_1.z
    .object({
    name: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.departments.validation.name),
    })
        .min(1, createValidationMessage(messages_1.messages.departments.validation.name)),
    organizationId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.departments.validation.organizationId),
    })
        .uuid("Invalid UUID format"),
    isActive: zod_1.z.boolean().optional(),
})
    .strict();
exports.updateDepartmentSchema = exports.createDepartmentSchema.partial().strict();
//# sourceMappingURL=department.validator.js.map