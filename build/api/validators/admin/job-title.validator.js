"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateJobTitleSchema = exports.createJobTitleSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const job_title_color_enum_1 = require("@/domain/enums/job-title-color.enum");
const createValidationMessage = (message) => JSON.stringify(message);
exports.createJobTitleSchema = zod_1.z
    .object({
    name: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.jobTitles.validation.name),
    })
        .min(1, createValidationMessage(messages_1.messages.jobTitles.validation.name)),
    description: zod_1.z
        .string()
        .optional()
        .refine((val) => !val || val.length > 0, createValidationMessage(messages_1.messages.jobTitles.validation.description)),
    color: zod_1.z.enum([
        job_title_color_enum_1.JobTitleColor.ORANGE,
        job_title_color_enum_1.JobTitleColor.YELLOW,
        job_title_color_enum_1.JobTitleColor.BLUE,
        job_title_color_enum_1.JobTitleColor.RED,
        job_title_color_enum_1.JobTitleColor.GREEN,
        job_title_color_enum_1.JobTitleColor.GRAY,
        job_title_color_enum_1.JobTitleColor.SIMON,
    ], {
        required_error: createValidationMessage(messages_1.messages.jobTitles.validation.color),
        invalid_type_error: createValidationMessage(messages_1.messages.jobTitles.validation.color),
    }),
    isActive: zod_1.z.boolean().optional(),
})
    .strict();
exports.updateJobTitleSchema = exports.createJobTitleSchema.partial().strict();
//# sourceMappingURL=job-title.validator.js.map