"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeListQuerySchema = exports.updateEmployeeSchema = exports.createEmployeeSchema = void 0;
const zod_1 = require("zod");
const messages_1 = require("@/utils/i18n/messages");
const file_type_enum_1 = require("@/domain/enums/file-type.enum");
const payment_method_enum_1 = require("@/domain/enums/payment-method.enum");
const academic_degree_enum_1 = require("@/domain/enums/academic-degree.enum");
const employee_type_enum_1 = require("@/domain/enums/employee-type.enum");
const createValidationMessage = (message) => JSON.stringify(message);
const fileSchema = zod_1.z
    .object({
    key: zod_1.z.string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.fileKey),
    }),
    fileType: zod_1.z.nativeEnum(file_type_enum_1.FileType, {
        required_error: createValidationMessage(messages_1.messages.employees.validation.fileType),
    }),
    expiryDate: zod_1.z.string().pipe(zod_1.z.coerce.date()).optional(),
})
    .strict()
    .superRefine((data, ctx) => {
    if (data.fileType === file_type_enum_1.FileType.ADDITIONAL_LICENSE) {
        if (data.expiryDate === undefined) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: "Expiry date is required for additional licenses",
                path: ["expiryDate"],
            });
        }
    }
    if (data.expiryDate && data.expiryDate <= new Date()) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            message: "Expiry date must be in the future",
            path: ["expiryDate"],
        });
    }
});
// Personal info schema - ALL fields optional, conditionally validated
const personalInfoSchema = zod_1.z
    .object({
    name: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.name),
    })
        .min(1)
        .optional(),
    email: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.email),
    })
        .email()
        .optional(),
    phoneNumber: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.phoneNumber),
    })
        .optional(),
    nationality: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.nationality),
    })
        .optional(),
    passportNumber: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.passportNumber),
    })
        .optional(),
    passportExpiry: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.passportExpiry),
    })
        .pipe(zod_1.z.coerce.date())
        .optional(),
    civilId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.civilId),
    })
        .optional(),
    civilIdExpiry: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.civilIdExpiry),
    })
        .pipe(zod_1.z.coerce.date())
        .optional(),
    address: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.address),
    })
        .optional(),
    joiningDate: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.joiningDate),
    })
        .pipe(zod_1.z.coerce.date())
        .optional(),
    iban: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.iban),
    })
        .optional(),
    photoKey: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.photoKey),
    })
        .optional(),
    departmentId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.departmentId),
    })
        .uuid("Invalid UUID format")
        .optional(),
    type: zod_1.z
        .nativeEnum(employee_type_enum_1.EmployeeType, {
        required_error: createValidationMessage(messages_1.messages.employees.validation.type),
    })
        .optional(),
    branchId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    isActive: zod_1.z.boolean().optional().default(true),
    isWages: zod_1.z.boolean().optional().default(false),
})
    .strict()
    .superRefine((data, ctx) => {
    // When isWages is false (regular employee), enforce original required fields
    if (!data.isWages) {
        // Originally required fields - enforce when not wages
        if (!data.name) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.name),
                path: ["name"],
            });
        }
        if (!data.email) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.email),
                path: ["email"],
            });
        }
        if (!data.phoneNumber) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.phoneNumber),
                path: ["phoneNumber"],
            });
        }
        if (!data.nationality) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.nationality),
                path: ["nationality"],
            });
        }
        if (!data.address) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.address),
                path: ["address"],
            });
        }
        if (!data.joiningDate) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.joiningDate),
                path: ["joiningDate"],
            });
        }
        // Removed validation for iban (now optional)
        // Removed validation for photoKey (now optional)
        if (!data.departmentId) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.departmentId),
                path: ["departmentId"],
            });
        }
        if (!data.type) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.type),
                path: ["type"],
            });
        }
        if (!data.branchId) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: "Branch ID is required",
                path: ["branchId"],
            });
        }
    }
    // When isWages is true, ALL fields are optional (no validation enforced)
});
// Academic info schema - ALL fields optional
const academicInfoSchema = zod_1.z
    .object({
    academicDegree: zod_1.z
        .nativeEnum(academic_degree_enum_1.AcademicDegree, {
        required_error: createValidationMessage(messages_1.messages.employees.validation.academicDegree),
    })
        .optional(),
    specialization: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.specialization),
    })
        .optional(),
    university: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.university),
    })
        .optional(),
    yearsOfExperience: zod_1.z
        .number({
        required_error: createValidationMessage(messages_1.messages.employees.validation.yearsOfExperience),
    })
        .min(0)
        .optional(),
    files: zod_1.z
        .array(fileSchema)
        .max(3, {
        message: createValidationMessage(messages_1.messages.employees.validation.maxFiles),
    })
        .optional(),
})
    .strict();
// Job info schema - ALL fields optional
const jobInfoSchema = zod_1.z
    .object({
    salary: zod_1.z
        .number({
        required_error: createValidationMessage(messages_1.messages.employees.validation.salary),
    })
        .positive()
        .optional(),
    annualVacation: zod_1.z
        .number({
        required_error: createValidationMessage(messages_1.messages.employees.validation.annualVacation),
    })
        .positive()
        .optional(),
    paymentMethod: zod_1.z
        .nativeEnum(payment_method_enum_1.PaymentMethod, {
        required_error: createValidationMessage(messages_1.messages.employees.validation.paymentMethod),
    })
        .optional(),
    jobTitleId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.jobTitleId),
    })
        .uuid("Invalid UUID format")
        .optional(),
    roleId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.roleId),
    })
        .uuid("Invalid UUID format")
        .optional(),
    workShiftId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.workShiftId),
    })
        .uuid("Invalid UUID format")
        .optional(),
    contractTypeId: zod_1.z
        .string({
        required_error: createValidationMessage(messages_1.messages.employees.validation.contractTypeId),
    })
        .uuid("Invalid UUID format")
        .optional(),
    branchId: zod_1.z.string().optional(),
    fingerprintId: zod_1.z.string().optional(),
    clockIn: zod_1.z
        .string()
        .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "Time format should be HH:MM (24-hour)")
        .optional(),
    clockOut: zod_1.z
        .string()
        .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "Time format should be HH:MM (24-hour)")
        .optional(),
})
    .strict();
// Update schemas (all fields optional)
const updatePersonalInfoSchema = zod_1.z
    .object({
    name: zod_1.z.string().min(1).optional(),
    email: zod_1.z.string().email().optional(),
    phoneNumber: zod_1.z.string().optional(),
    nationality: zod_1.z.string().optional(),
    passportNumber: zod_1.z.string().optional(),
    passportExpiry: zod_1.z.string().pipe(zod_1.z.coerce.date()).optional(),
    civilId: zod_1.z.string().optional(),
    civilIdExpiry: zod_1.z.string().pipe(zod_1.z.coerce.date()).optional(),
    address: zod_1.z.string().optional(),
    joiningDate: zod_1.z.string().pipe(zod_1.z.coerce.date()).optional(),
    iban: zod_1.z.string().optional(),
    photoKey: zod_1.z.string().optional(),
    departmentId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    type: zod_1.z.nativeEnum(employee_type_enum_1.EmployeeType).optional(),
    branchId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    isActive: zod_1.z.boolean().optional(),
    isWages: zod_1.z.boolean().optional(),
})
    .strict();
const updateAcademicInfoSchema = zod_1.z
    .object({
    academicDegree: zod_1.z.nativeEnum(academic_degree_enum_1.AcademicDegree).optional(),
    specialization: zod_1.z.string().optional(),
    university: zod_1.z.string().optional(),
    yearsOfExperience: zod_1.z.number().min(0).optional(),
    files: zod_1.z.array(fileSchema).max(3).optional(),
})
    .strict();
const updateJobInfoSchema = zod_1.z
    .object({
    salary: zod_1.z.number().positive().optional(),
    annualVacation: zod_1.z.number().positive().optional(),
    paymentMethod: zod_1.z.nativeEnum(payment_method_enum_1.PaymentMethod).optional(),
    jobTitleId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    roleId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    workShiftId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    contractTypeId: zod_1.z.string().uuid("Invalid UUID format").optional(),
    branchId: zod_1.z.string().optional(),
    fingerprintId: zod_1.z.string().optional(),
    clockIn: zod_1.z
        .string()
        .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "Time format should be HH:MM (24-hour)")
        .optional(),
    clockOut: zod_1.z
        .string()
        .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "Time format should be HH:MM (24-hour)")
        .optional(),
})
    .strict();
// Main create schema with conditional validation based on isWages
exports.createEmployeeSchema = zod_1.z
    .object({
    personalInfo: personalInfoSchema,
    academicInfo: academicInfoSchema,
    jobInfo: jobInfoSchema,
})
    .strict()
    .superRefine((data, ctx) => {
    const isWages = data.personalInfo.isWages || false;
    // When isWages is false (regular employee), enforce original required fields for academic info
    if (!isWages) {
        if (!data.academicInfo.academicDegree) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.academicDegree),
                path: ["academicInfo", "academicDegree"],
            });
        }
        if (!data.academicInfo.specialization) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.specialization),
                path: ["academicInfo", "specialization"],
            });
        }
        if (!data.academicInfo.university) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.university),
                path: ["academicInfo", "university"],
            });
        }
        if (data.academicInfo.yearsOfExperience === undefined) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.yearsOfExperience),
                path: ["academicInfo", "yearsOfExperience"],
            });
        }
        if (!data.academicInfo.files || data.academicInfo.files.length === 0) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.maxFiles),
                path: ["academicInfo", "files"],
            });
        }
        // When isWages is false (regular employee), enforce original required fields for job info
        if (!data.jobInfo.salary) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.salary),
                path: ["jobInfo", "salary"],
            });
        }
        if (!data.jobInfo.annualVacation) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.annualVacation),
                path: ["jobInfo", "annualVacation"],
            });
        }
        if (!data.jobInfo.paymentMethod) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.paymentMethod),
                path: ["jobInfo", "paymentMethod"],
            });
        }
        if (!data.jobInfo.jobTitleId) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.jobTitleId),
                path: ["jobInfo", "jobTitleId"],
            });
        }
        if (!data.jobInfo.roleId) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.roleId),
                path: ["jobInfo", "roleId"],
            });
        }
        if (!data.jobInfo.workShiftId) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.workShiftId),
                path: ["jobInfo", "workShiftId"],
            });
        }
        if (!data.jobInfo.contractTypeId) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                message: createValidationMessage(messages_1.messages.employees.validation.contractTypeId),
                path: ["jobInfo", "contractTypeId"],
            });
        }
    }
    // When isWages is true, ALL fields (personal, academic, job) are optional - no validation enforced
});
exports.updateEmployeeSchema = zod_1.z
    .object({
    personalInfo: updatePersonalInfoSchema.optional(),
    academicInfo: updateAcademicInfoSchema.optional(),
    jobInfo: updateJobInfoSchema.optional(),
})
    .strict();
exports.employeeListQuerySchema = zod_1.z
    .object({
    page: zod_1.z
        .string()
        .optional()
        .transform((val) => (val ? Number(val) : 1)),
    limit: zod_1.z
        .string()
        .optional()
        .transform((val) => (val ? Number(val) : 10)),
    search: zod_1.z.string().optional(),
    type: zod_1.z.nativeEnum(employee_type_enum_1.EmployeeType).optional(),
})
    .strict();
//# sourceMappingURL=employee.validator.js.map