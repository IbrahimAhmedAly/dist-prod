"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVehicleSchema = exports.createVehicleSchema = void 0;
const zod_1 = require("zod");
const getLocalizedMessage = (message, lang = "en") => message[lang] || message.en;
const createValidationMessages = (lang) => ({
    invalidSupervisor: {
        en: "Supervisor is required",
        ar: "المشرف مطلوب",
    },
    invalidDriverName: {
        en: "Driver name is required",
        ar: "اسم السائق مطلوب",
    },
    invalidPlateNumber: {
        en: "Plate number is required",
        ar: "رقم اللوحة مطلوب",
    },
    invalidNumberOfSeats: {
        en: "Number of seats must be a positive number",
        ar: "عدد المقاعد يجب أن يكون رقم موجب",
    },
    invalidNumberOfStudents: {
        en: "Number of students must be a positive number",
        ar: "عدد الطلاب يجب أن يكون رقم موجب",
    },
    invalidBusFees: {
        en: "Bus fees must be a positive number",
        ar: "رسوم الحافلة يجب أن تكون رقم موجب",
    },
    invalidBusKm: {
        en: "Bus kilometers must be a positive number",
        ar: "كيلومترات الحافلة يجب أن تكون رقم موجب",
    },
    invalidEmployeeId: {
        en: "Invalid employee ID format",
        ar: "صيغة معرف الموظف غير صحيحة",
    },
});
const createVehicleSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z
        .object({
        supervisorId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidSupervisor, lang),
        }),
        driverNameId: zod_1.z.string().uuid({
            message: getLocalizedMessage(messages.invalidDriverName, lang),
        }),
        plateNumber: zod_1.z.string().nonempty({
            message: getLocalizedMessage(messages.invalidPlateNumber, lang),
        }),
        numberOfSeats: zod_1.z.number().positive({
            message: getLocalizedMessage(messages.invalidNumberOfSeats, lang),
        }),
        numberOfStudents: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidNumberOfStudents, lang),
        })
            .optional(),
        busFees: zod_1.z.number().positive({
            message: getLocalizedMessage(messages.invalidBusFees, lang),
        }),
        busKm: zod_1.z.number().positive({
            message: getLocalizedMessage(messages.invalidBusKm, lang),
        }),
    })
        .refine((data) => data.numberOfStudents === undefined ||
        data.numberOfStudents <= data.numberOfSeats, {
        message: getLocalizedMessage({
            en: "Number of students cannot exceed number of seats",
            ar: "عدد الطلاب لا يمكن أن يتجاوز عدد المقاعد",
        }, lang),
        path: ["numberOfStudents"],
    });
};
exports.createVehicleSchema = createVehicleSchema;
const updateVehicleSchema = (lang = "en") => {
    const messages = createValidationMessages(lang);
    return zod_1.z.object({
        supervisorId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidSupervisor, lang),
        })
            .optional(),
        driverNameId: zod_1.z
            .string()
            .uuid({
            message: getLocalizedMessage(messages.invalidDriverName, lang),
        })
            .optional(),
        plateNumber: zod_1.z
            .string()
            .nonempty({
            message: getLocalizedMessage(messages.invalidPlateNumber, lang),
        })
            .optional(),
        numberOfSeats: zod_1.z
            .number()
            .positive({
            message: getLocalizedMessage(messages.invalidNumberOfSeats, lang),
        })
            .optional(),
        numberOfStudents: zod_1.z
            .number()
            .nonnegative({
            message: getLocalizedMessage(messages.invalidNumberOfStudents, lang),
        })
            .optional(),
        busFees: zod_1.z
            .number()
            .positive({
            message: getLocalizedMessage(messages.invalidBusFees, lang),
        })
            .optional(),
        busKm: zod_1.z
            .number()
            .positive({
            message: getLocalizedMessage(messages.invalidBusKm, lang),
        })
            .optional(),
    });
};
exports.updateVehicleSchema = updateVehicleSchema;
//# sourceMappingURL=vehicles.validation.js.map