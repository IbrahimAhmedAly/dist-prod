"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrganizationSchema = exports.createOrganizationSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const createFieldValidator = (fieldName, options = {}) => {
    const message = messages_1.messages.organizations.validation[fieldName];
    let validator = zod_1.z
        .string({
        required_error: JSON.stringify(message),
    })
        .min(1, JSON.stringify(message));
    if (options.isDate) {
        validator = zod_1.z
            .string({
            required_error: JSON.stringify(message),
        })
            .datetime(JSON.stringify(message));
    }
    return options.optional ? validator.optional() : validator;
};
exports.createOrganizationSchema = zod_1.z
    .object({
    legalName: createFieldValidator("legalName"),
    civilId: createFieldValidator("civilId"),
    authorizedSignatory: createFieldValidator("authorizedSignatory"),
    establishmentDate: createFieldValidator("establishmentDate", {
        isDate: true,
    }),
    owner: createFieldValidator("owner"),
    address: createFieldValidator("address"),
    description: createFieldValidator("description"),
    fieldsOfWork: createFieldValidator("fieldsOfWork"),
    phoneNumber: createFieldValidator("phoneNumber"),
    faxNumber: zod_1.z.string().optional(),
    yearDays: createFieldValidator("yearDays", { isDate: true }),
    licenseNumber: createFieldValidator("licenseNumber"),
    commercialRegistration: zod_1.z.string().optional(),
    legalOffice: createFieldValidator("legalOffice"),
})
    .strict();
exports.updateOrganizationSchema = exports.createOrganizationSchema
    .partial()
    .strict();
//# sourceMappingURL=organization.validator.js.map