"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppraisalController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const appraisalMessages = {
    created: {
        en: "Appraisal created successfully",
        ar: "تم إنشاء التقييم بنجاح",
    },
    updated: {
        en: "Appraisal updated successfully",
        ar: "تم تحديث التقييم بنجاح",
    },
    deleted: {
        en: "Appraisal deleted successfully",
        ar: "تم حذف التقييم بنجاح",
    },
    retrieved: {
        en: "Appraisals retrieved successfully",
        ar: "تم استرجاع التقييمات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create appraisal",
            ar: "فشل في إنشاء التقييم",
        },
        updateFailed: {
            en: "Failed to update appraisal",
            ar: "فشل في تحديث التقييم",
        },
        deleteFailed: {
            en: "Failed to delete appraisal",
            ar: "فشل في حذف التقييم",
        },
        retrieveFailed: {
            en: "Failed to retrieve appraisals",
            ar: "فشل في استرجاع التقييمات",
        },
        appraisalNotFound: {
            en: "Appraisal not found",
            ar: "التقييم غير موجود",
        },
        branchNotFound: {
            en: "Branch not found",
            ar: "الفرع غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        duplicateAppraisal: {
            en: "Appraisal already exists for this employee, branch, and month combination",
            ar: "التقييم موجود بالفعل لهذا المزيج من الموظف والفرع والشهر",
        },
    },
};
let AppraisalController = class AppraisalController {
    constructor() {
        // Check for duplicate appraisal combination
        this.checkDuplicateAppraisal = async (branchId, employeeId, month, excludeAppraisalId) => {
            // Create date for start and end of month to check duplicates
            const startOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
            const endOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0, 23, 59, 59, 999);
            const where = {
                branchId,
                employeeId,
                month: {
                    gte: startOfMonth,
                    lte: endOfMonth,
                },
            };
            if (excludeAppraisalId) {
                where.id = { not: excludeAppraisalId };
            }
            const count = await index_1.prismaService.prisma.appraisal.count({ where });
            return count > 0;
        };
        // Validate related entities exist
        this.validateRelatedEntities = async (branchId, employeeId) => {
            // Check if branch exists
            const branch = await index_1.prismaService.prisma.branch.findUnique({
                where: { id: branchId },
            });
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.branchNotFound, 404);
            }
            // Check if employee exists
            const employee = await index_1.prismaService.prisma.employee.findUnique({
                where: { id: employeeId },
            });
            if (!employee) {
                throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.employeeNotFound, 404);
            }
            return { branch, employee };
        };
        this.createAppraisal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate related entities exist
                await this.validateRelatedEntities(data.branchId, data.employeeId);
                // Check for duplicate appraisal combination
                const hasDuplicate = await this.checkDuplicateAppraisal(data.branchId, data.employeeId, data.month);
                if (hasDuplicate) {
                    throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.duplicateAppraisal, 400);
                }
                // Create appraisal
                const appraisal = await index_1.prismaService.prisma.appraisal.create({
                    data: {
                        branchId: data.branchId,
                        employeeId: data.employeeId,
                        month: data.month,
                        remarks: data.remarks,
                    },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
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
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, appraisal, appraisalMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, appraisalMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateAppraisal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing appraisal
                const appraisal = await index_1.prismaService.prisma.appraisal.findUnique({
                    where: { id },
                });
                if (!appraisal) {
                    throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.appraisalNotFound, 404);
                }
                // If updating branch, employee, or month, validate related entities
                if (data.branchId || data.employeeId) {
                    const branchId = data.branchId || appraisal.branchId;
                    const employeeId = data.employeeId || appraisal.employeeId;
                    await this.validateRelatedEntities(branchId, employeeId);
                    // Check for duplicate if combination is changing
                    const month = data.month || appraisal.month;
                    if (branchId !== appraisal.branchId ||
                        employeeId !== appraisal.employeeId ||
                        month.getTime() !== appraisal.month.getTime()) {
                        const hasDuplicate = await this.checkDuplicateAppraisal(branchId, employeeId, month, id);
                        if (hasDuplicate) {
                            throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.duplicateAppraisal, 400);
                        }
                    }
                }
                // Update appraisal
                const updatedAppraisal = await index_1.prismaService.prisma.appraisal.update({
                    where: { id },
                    data: {
                        branchId: data.branchId,
                        employeeId: data.employeeId,
                        month: data.month,
                        remarks: data.remarks,
                    },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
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
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedAppraisal, appraisalMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, appraisalMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteAppraisal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find appraisal to ensure it exists
                const appraisal = await index_1.prismaService.prisma.appraisal.findUnique({
                    where: { id },
                });
                if (!appraisal) {
                    throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.appraisalNotFound, 404);
                }
                // Delete appraisal
                await index_1.prismaService.prisma.appraisal.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, appraisalMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, appraisalMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getAppraisals = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, branchId, employeeId, month, year, page, limit } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                // Direct filters
                if (branchId)
                    where.branchId = branchId;
                if (employeeId)
                    where.employeeId = employeeId;
                // Month/Year filtering
                if (month || year) {
                    where.month = {};
                    if (year && month) {
                        const yearNum = parseInt(year);
                        const monthNum = parseInt(month) - 1; // JavaScript months are 0-based
                        const startOfMonth = new Date(yearNum, monthNum, 1);
                        const endOfMonth = new Date(yearNum, monthNum + 1, 0, 23, 59, 59, 999);
                        where.month.gte = startOfMonth;
                        where.month.lte = endOfMonth;
                    }
                    else if (year) {
                        const yearNum = parseInt(year);
                        const startOfYear = new Date(yearNum, 0, 1);
                        const endOfYear = new Date(yearNum, 11, 31, 23, 59, 59, 999);
                        where.month.gte = startOfYear;
                        where.month.lte = endOfYear;
                    }
                }
                // Search in remarks and employee name
                if (search) {
                    where.OR = [
                        {
                            remarks: {
                                contains: search,
                                mode: "insensitive",
                            },
                        },
                        {
                            employee: {
                                name: {
                                    contains: search,
                                    mode: "insensitive",
                                },
                            },
                        },
                    ];
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.appraisal.count({ where });
                // Fetch paginated appraisals with all required related data
                const appraisals = await index_1.prismaService.prisma.appraisal.findMany({
                    where,
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                    orderBy: {
                        month: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Format response data
                const formattedAppraisals = appraisals.map((appraisal) => {
                    var _a;
                    return ({
                        id: appraisal.id,
                        branchId: appraisal.branchId,
                        branchName: appraisal.branch.name,
                        employeeId: appraisal.employeeId,
                        employeeName: appraisal.employee.name,
                        employeeCode: appraisal.employee.employeeId,
                        departmentName: ((_a = appraisal.employee.department) === null || _a === void 0 ? void 0 : _a.name) || null,
                        month: appraisal.month,
                        remarks: appraisal.remarks,
                        isActive: appraisal.isActive,
                        createdAt: appraisal.createdAt,
                        updatedAt: appraisal.updatedAt,
                    });
                });
                // Format response with pagination
                const response = {
                    items: formattedAppraisals,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, appraisalMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, appraisalMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getAppraisalById = async (req, res) => {
            var _a;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const appraisal = await index_1.prismaService.prisma.appraisal.findUnique({
                    where: { id },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                });
                if (!appraisal) {
                    throw new ApplicationError_1.ApplicationError(appraisalMessages.errors.appraisalNotFound, 404);
                }
                // Format response
                const formattedAppraisal = {
                    id: appraisal.id,
                    branchId: appraisal.branchId,
                    branchName: appraisal.branch.name,
                    employeeId: appraisal.employeeId,
                    employeeName: appraisal.employee.name,
                    employeeCode: appraisal.employee.employeeId,
                    departmentName: ((_a = appraisal.employee.department) === null || _a === void 0 ? void 0 : _a.name) || null,
                    month: appraisal.month,
                    remarks: appraisal.remarks,
                    isActive: appraisal.isActive,
                    createdAt: appraisal.createdAt,
                    updatedAt: appraisal.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedAppraisal, appraisalMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, appraisalMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.AppraisalController = AppraisalController;
exports.AppraisalController = AppraisalController = __decorate([
    (0, tsyringe_1.injectable)()
], AppraisalController);
//# sourceMappingURL=appraisal.controller.js.map