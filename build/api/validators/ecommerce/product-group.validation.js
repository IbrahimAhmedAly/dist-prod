"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeAssignmentSchema = exports.assignProductSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    groupProductIdRequired: getLocalizedMessage(messages_1.messages.productGroups.validation.groupProductIdRequired, lang),
    assignedProductIdRequired: getLocalizedMessage(messages_1.messages.productGroups.validation.assignedProductIdRequired, lang),
    assignmentIdRequired: getLocalizedMessage(messages_1.messages.productGroups.validation.assignmentIdRequired, lang),
});
// Schema for assigning a product to a group
const assignProductSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        groupProductId: zod_1.z.string({
            required_error: messages.groupProductIdRequired,
        }),
        assignedProductId: zod_1.z.string({
            required_error: messages.assignedProductIdRequired,
        }),
    });
};
exports.assignProductSchema = assignProductSchema;
// Schema for removing a product from a group
const removeAssignmentSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        assignmentId: zod_1.z.string({
            required_error: messages.assignmentIdRequired,
        }),
    });
};
exports.removeAssignmentSchema = removeAssignmentSchema;
//# sourceMappingURL=product-group.validation.js.map