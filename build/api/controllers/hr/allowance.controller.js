"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllowanceController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const allowanceMessages = {
    created: {
        en: "Allowance created successfully",
        ar: "تم إنشاء البدل بنجاح",
    },
    updated: {
        en: "Allowance updated successfully",
        ar: "تم تحديث البدل بنجاح",
    },
    deleted: {
        en: "Allowance deleted successfully",
        ar: "تم حذف البدل بنجاح",
    },
    retrieved: {
        en: "Allowance retrieved successfully",
        ar: "تم استرجاع البدل بنجاح",
    },
    listed: {
        en: "Allowances listed successfully",
        ar: "تم سرد البدلات بنجاح",
    },
    errors: {
        notFound: {
            en: "Allowance not found",
            ar: "لم يتم العثور على البدل",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "لم يتم العثور على الموظف",
        },
        allowanceSettingNotFound: {
            en: "Allowance setting not found",
            ar: "لم يتم العثور على إعداد البدل",
        },
        createFailed: {
            en: "Failed to create allowance",
            ar: "فشل في إنشاء البدل",
        },
        updateFailed: {
            en: "Failed to update allowance",
            ar: "فشل في تحديث البدل",
        },
        deleteFailed: {
            en: "Failed to delete allowance",
            ar: "فشل في حذف البدل",
        },
        retrieveFailed: {
            en: "Failed to retrieve allowance",
            ar: "فشل في استرجاع البدل",
        },
        listFailed: {
            en: "Failed to list allowances",
            ar: "فشل في سرد البدلات",
        },
        invalidInput: {
            en: "Invalid input data",
            ar: "بيانات إدخال غير صالحة",
        },
    },
};
let AllowanceController = class AllowanceController {
    async createAllowance(req, res) {
        const lang = res.locals.lang || "en";
        try {
            const { employeeId, allowanceType, allowanceSettingId, paymentMethod, assignDate, } = req.body;
            // Check if employee exists
            const employee = await index_1.prismaService.prisma.employee.findUnique({
                where: { id: employeeId },
            });
            if (!employee) {
                throw new ApplicationError_1.ApplicationError(allowanceMessages.errors.employeeNotFound, 404);
            }
            // Check if allowance setting exists
            const allowanceSetting = await index_1.prismaService.prisma.allowanceSetting.findUnique({
                where: { id: allowanceSettingId },
            });
            if (!allowanceSetting) {
                throw new ApplicationError_1.ApplicationError(allowanceMessages.errors.allowanceSettingNotFound, 404);
            }
            // Create allowance
            const allowance = await index_1.prismaService.prisma.allowance.create({
                data: {
                    employeeId,
                    allowanceType,
                    allowanceSettingId,
                    paymentMethod,
                    assignDate: new Date(assignDate),
                },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                            employeeId: true,
                        },
                    },
                    allowanceSetting: true,
                },
            });
            success_interceptor_1.SuccessInterceptor.send(res, allowance, allowanceMessages.created, 201);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceMessages.errors.createFailed, 500, undefined, error);
            }
        }
    }
    async updateAllowance(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Allowance ID is required",
                    ar: "معرف البدل مطلوب",
                }, 400);
            }
            // Check if the allowance exists
            const existingAllowance = await index_1.prismaService.prisma.allowance.findUnique({
                where: { id },
            });
            if (!existingAllowance) {
                throw new ApplicationError_1.ApplicationError(allowanceMessages.errors.notFound, 404);
            }
            const { allowanceType, allowanceSettingId, paymentMethod, assignDate, isActive, } = req.body;
            // Check if allowance setting exists if provided
            if (allowanceSettingId) {
                const allowanceSetting = await index_1.prismaService.prisma.allowanceSetting.findUnique({
                    where: { id: allowanceSettingId },
                });
                if (!allowanceSetting) {
                    throw new ApplicationError_1.ApplicationError(allowanceMessages.errors.allowanceSettingNotFound, 404);
                }
            }
            // Update the allowance
            const updatedAllowance = await index_1.prismaService.prisma.allowance.update({
                where: { id },
                data: {
                    allowanceType,
                    allowanceSettingId,
                    paymentMethod,
                    assignDate: assignDate ? new Date(assignDate) : undefined,
                    isActive,
                },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                            employeeId: true,
                        },
                    },
                    allowanceSetting: true,
                },
            });
            success_interceptor_1.SuccessInterceptor.send(res, updatedAllowance, allowanceMessages.updated);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceMessages.errors.updateFailed, 500, undefined, error);
            }
        }
    }
    async deleteAllowance(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Allowance ID is required",
                    ar: "معرف البدل مطلوب",
                }, 400);
            }
            // Check if the allowance exists
            const existingAllowance = await index_1.prismaService.prisma.allowance.findUnique({
                where: { id },
            });
            if (!existingAllowance) {
                throw new ApplicationError_1.ApplicationError(allowanceMessages.errors.notFound, 404);
            }
            // Soft delete by setting isActive to false
            await index_1.prismaService.prisma.allowance.update({
                where: { id },
                data: { isActive: false },
            });
            success_interceptor_1.SuccessInterceptor.send(res, { id }, allowanceMessages.deleted);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceMessages.errors.deleteFailed, 500, undefined, error);
            }
        }
    }
    async getAllowanceById(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Allowance ID is required",
                    ar: "معرف البدل مطلوب",
                }, 400);
            }
            // Find the allowance by ID
            const allowance = await index_1.prismaService.prisma.allowance.findUnique({
                where: { id },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                            employeeId: true,
                            email: true,
                            phoneNumber: true,
                            civilId: true,
                            department: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                            jobInfo: {
                                select: {
                                    jobTitle: true,
                                },
                            },
                        },
                    },
                    allowanceSetting: true,
                },
            });
            if (!allowance) {
                throw new ApplicationError_1.ApplicationError(allowanceMessages.errors.notFound, 404);
            }
            success_interceptor_1.SuccessInterceptor.send(res, allowance, allowanceMessages.retrieved);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceMessages.errors.retrieveFailed, 500, undefined, error);
            }
        }
    }
    async getAllAllowances(req, res) {
        const lang = res.locals.lang || "en";
        const { page = "1", limit = "10", search, employeeId, allowanceType, status, } = req.query;
        try {
            const pageNumber = parseInt(page, 10);
            const limitNumber = parseInt(limit, 10);
            const skip = (pageNumber - 1) * limitNumber;
            // Build where condition for filters
            let where = {};
            if (search) {
                where = {
                    OR: [
                        {
                            employee: {
                                name: { contains: search, mode: "insensitive" },
                            },
                        },
                        {
                            employee: {
                                employeeId: { contains: search, mode: "insensitive" },
                            },
                        },
                        {
                            allowanceSetting: {
                                name: { contains: search, mode: "insensitive" },
                            },
                        },
                    ],
                };
            }
            if (employeeId) {
                where.employeeId = employeeId;
            }
            if (allowanceType) {
                where.allowanceType = allowanceType;
            }
            if (status) {
                where.isActive = status === "active";
            }
            // Get all allowances with pagination
            const [allowances, total] = await Promise.all([
                index_1.prismaService.prisma.allowance.findMany({
                    where,
                    skip,
                    take: limitNumber,
                    orderBy: { createdAt: "desc" },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                                jobInfo: {
                                    select: {
                                        jobTitle: {
                                            select: {
                                                name: true,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        allowanceSetting: {
                            select: {
                                id: true,
                                name: true,
                                fees: true,
                            },
                        },
                    },
                }),
                index_1.prismaService.prisma.allowance.count({ where }),
            ]);
            // Format the response
            const formattedAllowances = allowances.map((allowance) => {
                var _a, _b, _c;
                return ({
                    id: allowance.id,
                    employeeId: allowance.employeeId,
                    employeeName: allowance.employee.name,
                    employeeNumber: allowance.employee.employeeId,
                    department: (_a = allowance.employee.department) === null || _a === void 0 ? void 0 : _a.name,
                    jobTitle: (_c = (_b = allowance.employee.jobInfo) === null || _b === void 0 ? void 0 : _b.jobTitle) === null || _c === void 0 ? void 0 : _c.name,
                    allowanceType: allowance.allowanceType,
                    allowanceSetting: {
                        id: allowance.allowanceSetting.id,
                        name: allowance.allowanceSetting.name,
                        fees: allowance.allowanceSetting.fees,
                    },
                    paymentMethod: allowance.paymentMethod,
                    assignDate: allowance.assignDate,
                    isActive: allowance.isActive,
                    createdAt: allowance.createdAt,
                });
            });
            success_interceptor_1.SuccessInterceptor.send(res, {
                data: formattedAllowances,
                pagination: {
                    page: pageNumber,
                    limit: limitNumber,
                    totalItems: total,
                    totalPages: Math.ceil(total / limitNumber),
                },
            }, allowanceMessages.listed);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, allowanceMessages.errors.listFailed, 500, undefined, error);
        }
    }
};
exports.AllowanceController = AllowanceController;
exports.AllowanceController = AllowanceController = __decorate([
    (0, tsyringe_1.injectable)()
], AllowanceController);
//# sourceMappingURL=allowance.controller.js.map