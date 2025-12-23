"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateZoneToZoneGroupSchema = exports.createZoneToZoneGroupSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    zoneGroupIdRequired: getLocalizedMessage(messages_1.messages.zoneToZoneGroups.validation.zoneGroupIdRequired, lang),
    zoneIdsRequired: getLocalizedMessage(messages_1.messages.zoneToZoneGroups.validation.zoneIdsRequired, lang),
    zoneIdsArray: getLocalizedMessage(messages_1.messages.zoneToZoneGroups.validation.zoneIdsArray, lang),
    mappingsArray: getLocalizedMessage(messages_1.messages.zoneToZoneGroups.validation.mappingsArray, lang),
});
// Single mapping schema
const createSingleZoneToZoneGroupSchema = (lang) => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        zoneGroupId: zod_1.z.string({
            required_error: messages.zoneGroupIdRequired,
        }),
        zoneIds: zod_1.z.array(zod_1.z.string()).min(1, {
            message: messages.zoneIdsRequired,
        }),
    });
};
// Create zone-to-zone-group schema that supports single or multiple mappings
const createZoneToZoneGroupSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    const singleSchema = createSingleZoneToZoneGroupSchema(lang);
    return zod_1.z.union([
        // Single mapping
        singleSchema,
        // Array of mappings
        zod_1.z.array(singleSchema).min(1, {
            message: messages.mappingsArray,
        }),
    ]);
};
exports.createZoneToZoneGroupSchema = createZoneToZoneGroupSchema;
// Update zone-to-zone-group schema
const updateZoneToZoneGroupSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        zoneGroupId: zod_1.z.string().optional(),
        zoneIds: zod_1.z
            .array(zod_1.z.string())
            .min(1, {
            message: messages.zoneIdsRequired,
        })
            .optional(),
    });
};
exports.updateZoneToZoneGroupSchema = updateZoneToZoneGroupSchema;
//# sourceMappingURL=zone-to-zone-group.validation.js.map