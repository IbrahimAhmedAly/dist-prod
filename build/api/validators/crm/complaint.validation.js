"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateComplaintSchema = exports.createComplaintSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidTitle: {
        en: "Title is required",
        ar: "العنوان مطلوب",
    },
    invalidDescription: {
        en: "Description is required",
        ar: "الوصف مطلوب",
    },
    invalidComplaintDate: {
        en: "Complaint date is required",
        ar: "تاريخ الشكوى مطلوب",
    },
    invalidPriority: {
        en: "Invalid priority level",
        ar: "مستوى الأولوية غير صحيح",
    },
    invalidStatus: {
        en: "Invalid status",
        ar: "الحالة غير صحيحة",
    },
    invalidEmployeeId: {
        en: "Employee ID is required",
        ar: "معرف الموظف مطلوب",
    },
    invalidFileKey: {
        en: "Invalid file key format",
        ar: "صيغة مفتاح الملف غير صحيحة",
    },
});
const createComplaintSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidTitle, lang),
        }),
        description: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidDescription, lang),
        }),
        complaintDate: zod_1.z.coerce.date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidComplaintDate, lang),
            }),
        }),
        priority: zod_1.z
            .enum(["URGENT", "HIGH", "MEDIUM", "LOW"], {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidPriority, lang),
            }),
        })
            .optional(),
        status: zod_1.z
            .enum(["OPEN", "IN_PROGRESS", "CLOSED"], {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        employeeId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        }),
        attachments: zod_1.z
            .array(zod_1.z.object({
            fileKey: zod_1.z.string().nonempty({
                message: getLocalizedMessage(messages.invalidFileKey, lang),
            }),
        }))
            .optional(),
    });
};
exports.createComplaintSchema = createComplaintSchema;
const updateComplaintSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        title: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidTitle, lang),
        })
            .optional(),
        description: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidDescription, lang),
        })
            .optional(),
        complaintDate: zod_1.z.coerce
            .date({
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidComplaintDate, lang),
            }),
        })
            .optional(),
        priority: zod_1.z
            .enum(["URGENT", "HIGH", "MEDIUM", "LOW"], {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidPriority, lang),
            }),
        })
            .optional(),
        status: zod_1.z
            .enum(["OPEN", "IN_PROGRESS", "CLOSED"], {
            errorMap: () => ({
                message: getLocalizedMessage(messages.invalidStatus, lang),
            }),
        })
            .optional(),
        employeeId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidEmployeeId, lang),
        })
            .optional(),
        attachments: zod_1.z
            .array(zod_1.z.object({
            fileKey: zod_1.z.string().nonempty({
                message: getLocalizedMessage(messages.invalidFileKey, lang),
            }),
        }))
            .optional(),
    });
};
exports.updateComplaintSchema = updateComplaintSchema;
//# sourceMappingURL=complaint.validation.js.map