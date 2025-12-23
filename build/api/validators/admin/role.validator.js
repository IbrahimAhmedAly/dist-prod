"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRoleSchema = exports.createRoleSchema = void 0;
const zod_1 = require("zod");
exports.createRoleSchema = zod_1.z
    .object({
    name: zod_1.z.string().min(1, "Role name is required"),
    permissions: zod_1.z.array(zod_1.z.object({
        moduleId: zod_1.z.string().uuid("Invalid module ID"),
        canView: zod_1.z.boolean(),
        canAdd: zod_1.z.boolean(),
        canEdit: zod_1.z.boolean(),
        canDelete: zod_1.z.boolean(),
    })),
})
    .strict();
exports.updateRoleSchema = zod_1.z
    .object({
    name: zod_1.z.string().min(1, "Role name is required").optional(),
    isActive: zod_1.z.boolean().optional(),
    permissions: zod_1.z
        .array(zod_1.z.object({
        moduleId: zod_1.z.string().uuid("Invalid module ID"),
        canView: zod_1.z.boolean(),
        canAdd: zod_1.z.boolean(),
        canEdit: zod_1.z.boolean(),
        canDelete: zod_1.z.boolean(),
    }))
        .optional(),
})
    .strict();
//# sourceMappingURL=role.validator.js.map