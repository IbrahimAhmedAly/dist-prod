"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBranchSchema = exports.createBranchSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const createValidationMessage = (message) => JSON.stringify(message);
const gateSchema = zod_1.z.object({
    gateNumber: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.gateNumber),
    })
        .min(1),
    gateName: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.gateName),
    })
        .min(1),
});
exports.createBranchSchema = zod_1.z
    .object({
    name: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.name),
    })
        .min(1),
    address: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.address),
    })
        .min(1),
    email: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.email),
    })
        .email(),
    phoneNumber: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.phoneNumber),
    })
        .min(1),
    noOfGates: zod_1.z
        .number({
        required_error: createValidationMessage(messages_1.messages.branches.validation.noOfGates),
    })
        .min(1),
    organizationId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.organizationId),
    })
        .uuid("Invalid UUID format"),
    managerId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    workShiftId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.branches.validation.workShiftId),
    })
        .uuid("Invalid UUID format"),
    gates: zod_1.z.array(gateSchema),
    isActive: zod_1.z.boolean().optional(),
})
    .strict();
exports.updateBranchSchema = exports.createBranchSchema.partial().strict();
//# sourceMappingURL=branch.validator.js.map