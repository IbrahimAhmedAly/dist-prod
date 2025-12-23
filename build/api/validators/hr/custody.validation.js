"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignCustodySchema = exports.updateCustodySchema = exports.createCustodySchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidCustodyName: {
        en: "Custody name is required and must be at least 2 characters",
        ar: "اسم العهدة مطلوب ويجب أن يكون على الأقل حرفين",
    },
    invalidCustodyType: {
        en: "Invalid custody type",
        ar: "نوع العهدة غير صالح",
    },
    invalidCustodyTypeId: {
        en: "Custody type ID is required",
        ar: "معرف نوع العهدة مطلوب",
    },
    invalidSerialNumber: {
        en: "Serial number must be a positive integer",
        ar: "رقم السيريال يجب أن يكون رقم صحيح موجب",
    },
    invalidItems: {
        en: "Items must be an array of strings",
        ar: "العناصر يجب أن تكون مصفوفة من النصوص",
    },
    invalidItemString: {
        en: "Each item must be a non-empty string",
        ar: "كل عنصر يجب أن يكون نص غير فارغ",
    },
    invalidStatus: {
        en: "Invalid custody status",
        ar: "حالة العهدة غير صالحة",
    },
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    custodyNameMaxLength: {
        en: "Custody name must not exceed 200 characters",
        ar: "اسم العهدة يجب ألا يتجاوز 200 حرف",
    },
    itemMaxLength: {
        en: "Each item must not exceed 500 characters",
        ar: "كل عنصر يجب ألا يتجاوز 500 حرف",
    },
    maxItemsLimit: {
        en: "Maximum 50 items are allowed",
        ar: "الحد الأقصى 50 عنصر مسموح",
    },
});
const custodyTypeEnum = zod_1.z.enum([
    "WITH_SERIAL",
    "WITH_ITEMS",
    "WITH_SERIAL_AND_ITEMS",
]);
const custodyStatusEnum = zod_1.z.enum([
    "ASSIGNED_TO_EMPLOYEE",
    "AVAILABLE",
    "UNAVAILABLE",
]);
const createCustodySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        custodyName: zod_1.z
            .string()
            .min(2, {
            message: getLocalizedMessage(messages.invalidCustodyName, lang),
        })
            .max(200, {
            message: getLocalizedMessage(messages.custodyNameMaxLength, lang),
        })
            .trim(),
        type: custodyTypeEnum.refine((value) => ["WITH_SERIAL", "WITH_ITEMS", "WITH_SERIAL_AND_ITEMS"].includes(value), {
            message: getLocalizedMessage(messages.invalidCustodyType, lang),
        }),
        custodyTypeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidCustodyTypeId, lang),
        }),
        serialNumber: zod_1.z
            .number()
            .int()
            .positive({
            message: getLocalizedMessage(messages.invalidSerialNumber, lang),
        })
            .optional(),
        items: zod_1.z
            .array(zod_1.z
            .string()
            .min(1, {
            message: getLocalizedMessage(messages.invalidItemString, lang),
        })
            .max(500, {
            message: getLocalizedMessage(messages.itemMaxLength, lang),
        })
            .trim())
            .max(50, {
            message: getLocalizedMessage(messages.maxItemsLimit, lang),
        })
            .optional(),
    });
};
exports.createCustodySchema = createCustodySchema;
const updateCustodySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        custodyName: zod_1.z
            .string()
            .min(2, {
            message: getLocalizedMessage(messages.invalidCustodyName, lang),
        })
            .max(200, {
            message: getLocalizedMessage(messages.custodyNameMaxLength, lang),
        })
            .trim()
            .optional(),
        type: custodyTypeEnum
            .refine((value) => ["WITH_SERIAL", "WITH_ITEMS", "WITH_SERIAL_AND_ITEMS"].includes(value), {
            message: getLocalizedMessage(messages.invalidCustodyType, lang),
        })
            .optional(),
        custodyTypeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidCustodyTypeId, lang),
        })
            .optional(),
        serialNumber: zod_1.z
            .number()
            .int()
            .positive({
            message: getLocalizedMessage(messages.invalidSerialNumber, lang),
        })
            .nullable()
            .optional(),
        items: zod_1.z
            .array(zod_1.z
            .string()
            .min(1, {
            message: getLocalizedMessage(messages.invalidItemString, lang),
        })
            .max(500, {
            message: getLocalizedMessage(messages.itemMaxLength, lang),
        })
            .trim())
            .max(50, {
            message: getLocalizedMessage(messages.maxItemsLimit, lang),
        })
            .optional(),
        status: zod_1.z
            .enum(["AVAILABLE", "UNAVAILABLE"])
            .refine((value) => ["AVAILABLE", "UNAVAILABLE"].includes(value), {
            message: getLocalizedMessage(messages.invalidStatus, lang),
        })
            .optional(),
    })
        .refine((data) => data.custodyName ||
        data.type ||
        data.custodyTypeId ||
        data.serialNumber !== undefined ||
        data.items !== undefined ||
        data.status, {
        message: lang === "ar"
            ? "يجب تقديم حقل واحد على الأقل للتحديث"
            : "At least one field must be provided for update",
    });
};
exports.updateCustodySchema = updateCustodySchema;
const assignCustodySchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
    });
};
exports.assignCustodySchema = assignCustodySchema;
//# sourceMappingURL=custody.validation.js.map