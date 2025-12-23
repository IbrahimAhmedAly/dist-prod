"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateContractTypeSchema = exports.createContractTypeSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const createValidationMessage = (message) => JSON.stringify(message);
exports.createContractTypeSchema = zod_1.z
    .object({
    name: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.contractTypes.validation.name),
    })
        .min(1, createValidationMessage(messages_1.messages.contractTypes.validation.name)),
    duration: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.contractTypes.validation.duration),
    })
        .min(1, createValidationMessage(messages_1.messages.contractTypes.validation.duration)),
    noticePeriod: zod_1.z.string().optional(),
    isActive: zod_1.z.boolean().optional(),
})
    .strict();
exports.updateContractTypeSchema = exports.createContractTypeSchema
    .partial()
    .strict();
//# sourceMappingURL=contract-type.validator.js.map