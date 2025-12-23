"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateWorkShiftSchema = exports.createWorkShiftSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const timeRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;
const createValidationMessage = (message) => JSON.stringify(message);
const timeSchema = zod_1.z.object({
    timeFrom: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.workShifts.validation.timeFrom),
    })
        .regex(timeRegex, createValidationMessage(messages_1.messages.workShifts.validation.timeFrom)),
    timeTo: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.workShifts.validation.timeTo),
    })
        .regex(timeRegex, createValidationMessage(messages_1.messages.workShifts.validation.timeTo)),
});
exports.createWorkShiftSchema = zod_1.z
    .object({
    name: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.workShifts.validation.name),
    })
        .min(1, createValidationMessage(messages_1.messages.workShifts.validation.name)),
    allowanceTime: zod_1.z.number({
        required_error: createValidationMessage(messages_1.messages.workShifts.validation.allowanceTime),
    }),
    times: zod_1.z
        .array(timeSchema, {
        required_error: createValidationMessage(messages_1.messages.workShifts.validation.timeFrom),
    })
        .min(1, createValidationMessage(messages_1.messages.workShifts.validation.timeFrom)),
    isActive: zod_1.z.boolean().default(true),
})
    .strict();
exports.updateWorkShiftSchema = exports.createWorkShiftSchema.partial().strict();
//# sourceMappingURL=work-shift.validator.js.map