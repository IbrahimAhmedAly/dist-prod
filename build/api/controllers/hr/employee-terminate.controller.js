"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeTerminationController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
// Helper function to safely get messages
function getMessage(messageObj, lang) {
    return messageObj[lang] || messageObj.en;
}
const messages = {
    termination: {
        created: {
            en: "Employee terminated successfully",
            ar: "تم إنهاء خدمة الموظف بنجاح",
        },
        retrieved: {
            en: "Termination details retrieved successfully",
            ar: "تم استرجاع تفاصيل إنهاء الخدمة بنجاح",
        },
        listed: {
            en: "Terminated employees listed successfully",
            ar: "تم سرد الموظفين المنتهية خدمتهم بنجاح",
        },
        updated: {
            en: "Termination record updated successfully",
            ar: "تم تحديث سجل إنهاء الخدمة بنجاح",
        },
        deleted: {
            en: "Termination record deleted successfully",
            ar: "تم حذف سجل إنهاء الخدمة بنجاح",
        },
        errors: {
            notFound: {
                en: "Employee not found",
                ar: "لم يتم العثور على الموظف",
            },
            alreadyTerminated: {
                en: "Employee is already terminated",
                ar: "تم إنهاء خدمة الموظف مسبقاً",
            },
            terminationNotFound: {
                en: "Termination record not found",
                ar: "لم يتم العثور على سجل إنهاء الخدمة",
            },
            createFailed: {
                en: "Failed to terminate employee",
                ar: "فشل في إنهاء خدمة الموظف",
            },
            retrieveFailed: {
                en: "Failed to retrieve termination details",
                ar: "فشل في استرجاع تفاصيل إنهاء الخدمة",
            },
            listFailed: {
                en: "Failed to list terminated employees",
                ar: "فشل في سرد الموظفين المنتهية خدمتهم",
            },
            updateFailed: {
                en: "Failed to update termination record",
                ar: "فشل في تحديث سجل إنهاء الخدمة",
            },
            deleteFailed: {
                en: "Failed to delete termination record",
                ar: "فشل في حذف سجل إنهاء الخدمة",
            },
            invalidDate: {
                en: "Termination date is invalid",
                ar: "تاريخ إنهاء الخدمة غير صالح",
            },
            futureDateNotAllowed: {
                en: "Termination date cannot be in the future",
                ar: "لا يمكن أن يكون تاريخ إنهاء الخدمة في المستقبل",
            },
        },
    },
    rehire: {
        success: {
            en: "Employee rehired successfully",
            ar: "تمت إعادة توظيف الموظف بنجاح",
        },
        retrieved: {
            en: "Rehire details retrieved successfully",
            ar: "تم استرجاع تفاصيل إعادة التوظيف بنجاح",
        },
        errors: {
            notFound: {
                en: "Employee not found",
                ar: "لم يتم العثور على الموظف",
            },
            notTerminated: {
                en: "Employee is not terminated",
                ar: "لم يتم إنهاء خدمة الموظف",
            },
            failed: {
                en: "Failed to rehire employee",
                ar: "فشل في إعادة توظيف الموظف",
            },
            invalidDate: {
                en: "Rehire date is invalid",
                ar: "تاريخ إعادة التوظيف غير صالح",
            },
            beforeTerminationDate: {
                en: "Rehire date cannot be before termination date",
                ar: "لا يمكن أن يكون تاريخ إعادة التوظيف قبل تاريخ إنهاء الخدمة",
            },
            retrieveFailed: {
                en: "Failed to retrieve rehire details",
                ar: "فشل في استرجاع تفاصيل إعادة التوظيف",
            },
        },
    },
    common: {
        unexpectedError: {
            en: "An unexpected error occurred",
            ar: "حدث خطأ غير متوقع",
        },
        missingRequiredFields: {
            en: "Missing required fields",
            ar: "حقول مطلوبة مفقودة",
        },
        unauthorizedAction: {
            en: "You are not authorized to perform this action",
            ar: "غير مصرح لك بتنفيذ هذا الإجراء",
        },
        successfulOperation: {
            en: "Operation completed successfully",
            ar: "تمت العملية بنجاح",
        },
    },
};
let EmployeeTerminationController = class EmployeeTerminationController {
    async terminateEmployee(req, res) {
        const lang = (res.locals.lang || "en");
        try {
            const { employeeId, terminationDate } = req.body;
            const terminationDateObj = new Date(terminationDate);
            // Check if employee exists
            const employee = await index_1.prismaService.prisma.employee.findUnique({
                where: { id: employeeId },
            });
            if (!employee) {
                throw new ApplicationError_1.ApplicationError(getMessage(messages.termination.errors.notFound, lang), 404);
            }
            // Check if employee is already terminated
            const existingTermination = await index_1.prismaService.prisma.employeeTermination.findUnique({
                where: { employeeId },
            });
            if (existingTermination) {
                throw new ApplicationError_1.ApplicationError(getMessage(messages.termination.errors.alreadyTerminated, lang), 400);
            }
            const currentPeriod = await index_1.prismaService.prisma.employmentPeriod.findFirst({
                where: {
                    employeeId,
                    isActive: true,
                },
            });
            if (currentPeriod && terminationDateObj < currentPeriod.startDate) {
                throw new ApplicationError_1.ApplicationError(getMessage({
                    en: "Termination date cannot be before the employment start date",
                    ar: "لا يمكن أن يكون تاريخ إنهاء الخدمة قبل تاريخ بدء التوظيف",
                }, lang), 400);
            }
            // Use a transaction to ensure data consistency
            const result = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                // 1. Create termination record
                const termination = await prisma.employeeTermination.create({
                    data: {
                        employeeId,
                        terminationDate: terminationDateObj,
                        reason: req.body.reason || null,
                    },
                    include: {
                        employee: true,
                    },
                });
                // 2. Find current active employment period
                const currentPeriod = await prisma.employmentPeriod.findFirst({
                    where: {
                        employeeId,
                        isActive: true,
                    },
                });
                // 3. Update employment period if exists
                if (currentPeriod) {
                    await prisma.employmentPeriod.update({
                        where: { id: currentPeriod.id },
                        data: {
                            endDate: terminationDateObj,
                            isActive: false,
                            terminationReason: req.body.reason || null,
                        },
                    });
                }
                else {
                    // Create a new employment period that ends on termination date
                    await prisma.employmentPeriod.create({
                        data: {
                            employeeId,
                            startDate: employee.joiningDate || new Date(),
                            endDate: terminationDateObj,
                            isActive: false,
                            terminationReason: req.body.reason || null,
                        },
                    });
                }
                // 4. Update employee status
                await prisma.employee.update({
                    where: { id: employeeId },
                    data: {
                        isActive: false,
                    },
                });
                return termination;
            });
            success_interceptor_1.SuccessInterceptor.send(res, result, messages.termination.created, 201);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, getMessage(messages.termination.errors.createFailed, lang), 500, undefined, error);
            }
        }
    }
    async rehireEmployee(req, res) {
        const lang = (res.locals.lang || "en");
        try {
            const { employeeId, rehireDate } = req.body;
            const rehireDateObj = new Date(rehireDate);
            // Check if employee exists
            const employee = await index_1.prismaService.prisma.employee.findUnique({
                where: { id: employeeId },
            });
            if (!employee) {
                throw new ApplicationError_1.ApplicationError(getMessage(messages.termination.errors.notFound, lang), 404);
            }
            // Check if employee is terminated
            const termination = await index_1.prismaService.prisma.employeeTermination.findUnique({
                where: { employeeId },
            });
            if (!termination) {
                throw new ApplicationError_1.ApplicationError(getMessage(messages.rehire.errors.notTerminated, lang), 400);
            }
            // Use a transaction to update multiple records
            const result = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                // 1. Delete termination record
                await prisma.employeeTermination.delete({
                    where: { employeeId },
                });
                // 2. Find the most recent employment period
                const lastPeriod = await prisma.employmentPeriod.findFirst({
                    where: {
                        employeeId,
                    },
                    orderBy: {
                        endDate: "desc",
                    },
                });
                // 3. Create new employment period
                const newPeriod = await prisma.employmentPeriod.create({
                    data: {
                        employeeId,
                        startDate: rehireDateObj,
                        isActive: true,
                        isRehire: true,
                        previousPeriodId: (lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.id) || null,
                    },
                });
                // 4. Update employee status
                const updatedEmployee = await prisma.employee.update({
                    where: { id: employeeId },
                    data: {
                        isActive: true,
                    },
                    include: {
                        department: true,
                        branch: true,
                        jobInfo: {
                            include: {
                                jobTitle: true,
                                role: true,
                                workShift: true,
                                contractType: true,
                            },
                        },
                    },
                });
                return {
                    employee: updatedEmployee,
                    rehireDate: rehireDateObj,
                    employmentPeriod: newPeriod,
                };
            });
            success_interceptor_1.SuccessInterceptor.send(res, result, messages.rehire.success, 200);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, getMessage(messages.rehire.errors.failed, lang), 500, undefined, error);
            }
        }
    }
    async deleteTermination(req, res) {
        const lang = (res.locals.lang || "en");
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Termination ID is required",
                    ar: "معرف سجل إنهاء الخدمة مطلوب",
                }, 400);
            }
            // Check if termination record exists
            const existingTermination = await index_1.prismaService.prisma.employeeTermination.findUnique({
                where: { id },
                include: {
                    employee: true,
                },
            });
            if (!existingTermination) {
                throw new ApplicationError_1.ApplicationError(getMessage(messages.termination.errors.terminationNotFound, lang), 404);
            }
            // Use transaction to update all related records
            const result = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                // 1. Delete termination record
                await prisma.employeeTermination.delete({
                    where: { id },
                });
                // 2. Find most recent employment period
                const lastPeriod = await prisma.employmentPeriod.findFirst({
                    where: {
                        employeeId: existingTermination.employeeId,
                        isActive: false,
                    },
                    orderBy: {
                        endDate: "desc",
                    },
                });
                // 3. Reactivate employment period if found
                if (lastPeriod) {
                    await prisma.employmentPeriod.update({
                        where: { id: lastPeriod.id },
                        data: {
                            endDate: null,
                            isActive: true,
                            terminationReason: null,
                        },
                    });
                }
                // 4. Reactivate employee
                await prisma.employee.update({
                    where: { id: existingTermination.employeeId },
                    data: {
                        isActive: true,
                    },
                });
                return {
                    id,
                    employeeId: existingTermination.employeeId,
                    message: "Termination record deleted and employee reactivated",
                };
            });
            success_interceptor_1.SuccessInterceptor.send(res, result, messages.termination.deleted);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, getMessage(messages.termination.errors.deleteFailed, lang), 500, undefined, error);
            }
        }
    }
    async getTerminatedEmployees(req, res) {
        const lang = (res.locals.lang || "en");
        const { page = "1", limit = "10", search, branchId, departmentId, } = req.query;
        try {
            const pageNumber = parseInt(page, 10);
            const limitNumber = parseInt(limit, 10);
            const skip = (pageNumber - 1) * limitNumber;
            // Build where conditions
            const where = {}; // Using any type to avoid TypeScript errors
            if (search) {
                where.employee = {
                    OR: [
                        { name: { contains: search, mode: "insensitive" } },
                        { employeeId: { contains: search, mode: "insensitive" } },
                        { civilId: { contains: search, mode: "insensitive" } },
                    ],
                };
            }
            if (branchId) {
                where.employee = Object.assign(Object.assign({}, where.employee), { branchId: branchId });
            }
            if (departmentId) {
                where.employee = Object.assign(Object.assign({}, where.employee), { departmentId: departmentId });
            }
            // Get terminated employees with pagination
            const [terminations, total] = await Promise.all([
                index_1.prismaService.prisma.employeeTermination.findMany({
                    where,
                    skip,
                    take: limitNumber,
                    orderBy: { terminationDate: "desc" },
                    include: {
                        employee: {
                            include: {
                                department: true,
                                branch: true,
                                jobInfo: {
                                    include: {
                                        jobTitle: true,
                                    },
                                },
                            },
                        },
                    },
                }),
                index_1.prismaService.prisma.employeeTermination.count({ where }),
            ]);
            // Format response
            const formattedTerminations = terminations.map((termination) => {
                var _a, _b, _c, _d, _e, _f, _g;
                return ({
                    id: termination.id,
                    terminationDate: termination.terminationDate,
                    employee: {
                        id: termination.employee.id,
                        employeeId: termination.employee.employeeId,
                        name: termination.employee.name,
                        civilId: termination.employee.civilId,
                        department: ((_b = (_a = termination.employee) === null || _a === void 0 ? void 0 : _a.department) === null || _b === void 0 ? void 0 : _b.name) || null,
                        jobTitle: ((_e = (_d = (_c = termination.employee) === null || _c === void 0 ? void 0 : _c.jobInfo) === null || _d === void 0 ? void 0 : _d.jobTitle) === null || _e === void 0 ? void 0 : _e.name) || null,
                        phoneNumber: termination.employee.phoneNumber,
                        email: termination.employee.email,
                        branch: ((_g = (_f = termination.employee) === null || _f === void 0 ? void 0 : _f.branch) === null || _g === void 0 ? void 0 : _g.name) || null,
                    },
                    createdAt: termination.createdAt,
                });
            });
            success_interceptor_1.SuccessInterceptor.send(res, {
                data: formattedTerminations,
                pagination: {
                    page: pageNumber,
                    limit: limitNumber,
                    totalItems: total,
                    totalPages: Math.ceil(total / limitNumber),
                },
            }, messages.termination.listed);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, getMessage(messages.termination.errors.listFailed, lang), 500, undefined, error);
        }
    }
};
exports.EmployeeTerminationController = EmployeeTerminationController;
exports.EmployeeTerminationController = EmployeeTerminationController = __decorate([
    (0, tsyringe_1.injectable)()
], EmployeeTerminationController);
//# sourceMappingURL=employee-terminate.controller.js.map