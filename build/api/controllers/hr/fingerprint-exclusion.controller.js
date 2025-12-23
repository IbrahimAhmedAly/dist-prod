"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintExclusionController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages = {
    created: {
        en: "Employee(s) excluded from fingerprint successfully",
        ar: "تم استبعاد الموظف(ين) من البصمة بنجاح",
    },
    updated: {
        en: "Fingerprint exclusion updated successfully",
        ar: "تم تحديث استبعاد البصمة بنجاح",
    },
    deleted: {
        en: "Fingerprint exclusion deleted successfully",
        ar: "تم حذف استبعاد البصمة بنجاح",
    },
    branchExclusionsDeleted: {
        en: "All fingerprint exclusions for this branch deleted successfully",
        ar: "تم حذف جميع استبعادات البصمة لهذا الفرع بنجاح",
    },
    retrieved: {
        en: "Fingerprint exclusion details retrieved successfully",
        ar: "تم استرجاع تفاصيل استبعاد البصمة بنجاح",
    },
    listed: {
        en: "Fingerprint exclusions listed successfully",
        ar: "تم سرد استبعادات البصمة بنجاح",
    },
    errors: {
        employeeNotFound: {
            en: "One or more employees not found",
            ar: "لم يتم العثور على موظف واحد أو أكثر",
        },
        branchNotFound: {
            en: "Branch not found",
            ar: "لم يتم العثور على الفرع",
        },
        exclusionNotFound: {
            en: "Fingerprint exclusion not found",
            ar: "لم يتم العثور على استبعاد البصمة",
        },
        duplicateExclusion: {
            en: "Employee is already excluded for this branch",
            ar: "تم استبعاد الموظف بالفعل لهذا الفرع",
        },
        createFailed: {
            en: "Failed to create fingerprint exclusion",
            ar: "فشل في إنشاء استبعاد البصمة",
        },
        updateFailed: {
            en: "Failed to update fingerprint exclusion",
            ar: "فشل في تحديث استبعاد البصمة",
        },
        deleteFailed: {
            en: "Failed to delete fingerprint exclusion",
            ar: "فشل في حذف استبعاد البصمة",
        },
        retrieveFailed: {
            en: "Failed to retrieve fingerprint exclusion details",
            ar: "فشل في استرجاع تفاصيل استبعاد البصمة",
        },
        listFailed: {
            en: "Failed to list fingerprint exclusions",
            ar: "فشل في سرد استبعادات البصمة",
        },
    },
};
let FingerprintExclusionController = class FingerprintExclusionController {
    async createExclusion(req, res) {
        const lang = res.locals.lang || "en";
        try {
            const { branchId, employeeIds, reason } = req.body;
            // Verify branch exists
            const branch = await index_1.prismaService.prisma.branch.findUnique({
                where: { id: branchId },
            });
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(messages.errors.branchNotFound, 404);
            }
            // Verify all employees exist and are assigned to this branch
            const employees = await index_1.prismaService.prisma.employee.findMany({
                where: {
                    id: { in: employeeIds },
                    branchId: branchId, // Check that employees belong to this branch
                },
            });
            if (employees.length === 0) {
                throw new ApplicationError_1.ApplicationError({
                    en: "No employees found that are assigned to this branch",
                    ar: "لم يتم العثور على موظفين معينين لهذا الفرع",
                }, 404);
            }
            const foundEmployeeIds = employees.map((emp) => emp.id);
            const notFoundEmployeeIds = employeeIds.filter((id) => !foundEmployeeIds.includes(id));
            if (notFoundEmployeeIds.length > 0) {
                throw new ApplicationError_1.ApplicationError({
                    en: `Employees with IDs ${notFoundEmployeeIds.join(", ")} are not assigned to this branch or don't exist`,
                    ar: `الموظفون ذوو المعرفات ${notFoundEmployeeIds.join(", ")} غير معينين لهذا الفرع أو غير موجودين`,
                }, 400);
            }
            // Check for existing exclusions to avoid duplicates
            const existingExclusions = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findMany({
                where: {
                    branchId,
                    employeeId: { in: employeeIds },
                },
            });
            const existingEmployeeIds = existingExclusions.map((exclusion) => exclusion.employeeId);
            const newEmployeeIds = employeeIds.filter((id) => !existingEmployeeIds.includes(id));
            if (newEmployeeIds.length === 0) {
                throw new ApplicationError_1.ApplicationError(messages.errors.duplicateExclusion, 400);
            }
            // Create exclusions for new employees
            const exclusions = await index_1.prismaService.prisma.$transaction(newEmployeeIds.map((employeeId) => index_1.prismaService.prisma.fingerprintExcludedEmployee.create({
                data: {
                    employeeId,
                    branchId,
                    reason,
                    isActive: true,
                },
            })));
            success_interceptor_1.SuccessInterceptor.send(res, exclusions, messages.created, 201);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, messages.errors.createFailed, 500, undefined, error);
            }
        }
    }
    async updateBranchExclusions(req, res) {
        const lang = res.locals.lang || "en";
        try {
            const { branchId, addEmployeeIds = [], removeEmployeeIds = [], reason, } = req.body;
            const branch = await index_1.prismaService.prisma.branch.findUnique({
                where: { id: branchId },
            });
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(messages.errors.branchNotFound, 404);
            }
            // If adding employees, verify they exist and are assigned to this branch
            if (addEmployeeIds.length > 0) {
                const employees = await index_1.prismaService.prisma.employee.findMany({
                    where: {
                        id: { in: addEmployeeIds },
                        branchId: branchId,
                    },
                });
                if (employees.length !== addEmployeeIds.length) {
                    const foundEmployeeIds = employees.map((emp) => emp.id);
                    const notFoundEmployeeIds = addEmployeeIds.filter((id) => !foundEmployeeIds.includes(id));
                    throw new ApplicationError_1.ApplicationError({
                        en: `Employees with IDs ${notFoundEmployeeIds.join(", ")} are not assigned to this branch or don't exist`,
                        ar: `الموظفون ذوو المعرفات ${notFoundEmployeeIds.join(", ")} غير معينين لهذا الفرع أو غير موجودين`,
                    }, 400);
                }
                // Check for existing exclusions to avoid duplicates
                const existingExclusions = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findMany({
                    where: {
                        branchId,
                        employeeId: { in: addEmployeeIds },
                    },
                });
                const existingEmployeeIds = existingExclusions.map((exclusion) => exclusion.employeeId);
                const newEmployeeIds = addEmployeeIds.filter((id) => !existingEmployeeIds.includes(id));
                // Create new exclusions
                if (newEmployeeIds.length > 0) {
                    await index_1.prismaService.prisma.$transaction(newEmployeeIds.map((employeeId) => index_1.prismaService.prisma.fingerprintExcludedEmployee.create({
                        data: {
                            employeeId,
                            branchId,
                            reason,
                            isActive: true,
                        },
                    })));
                }
            }
            // If removing employees, delete their exclusion records
            if (removeEmployeeIds.length > 0) {
                await index_1.prismaService.prisma.fingerprintExcludedEmployee.deleteMany({
                    where: {
                        branchId,
                        employeeId: { in: removeEmployeeIds },
                    },
                });
            }
            // Get updated list of exclusions for this branch
            const updatedExclusions = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findMany({
                where: { branchId },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                            employeeId: true,
                            civilId: true,
                        },
                    },
                },
            });
            success_interceptor_1.SuccessInterceptor.send(res, updatedExclusions, messages.updated);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, messages.errors.updateFailed, 500, undefined, error);
            }
        }
    }
    async deleteExclusion(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            // Check if exclusion exists
            const existingExclusion = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findUnique({
                where: { id },
            });
            if (!existingExclusion) {
                throw new ApplicationError_1.ApplicationError(messages.errors.exclusionNotFound, 404);
            }
            // Delete the exclusion
            await index_1.prismaService.prisma.fingerprintExcludedEmployee.delete({
                where: { id },
            });
            success_interceptor_1.SuccessInterceptor.send(res, null, messages.deleted);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, messages.errors.deleteFailed, 500, undefined, error);
            }
        }
    }
    async deleteBranchExclusions(req, res) {
        const lang = res.locals.lang || "en";
        const { branchId } = req.params;
        try {
            // Verify branch exists
            const branch = await index_1.prismaService.prisma.branch.findUnique({
                where: { id: branchId },
            });
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(messages.errors.branchNotFound, 404);
            }
            // Delete all exclusions for this branch
            await index_1.prismaService.prisma.fingerprintExcludedEmployee.deleteMany({
                where: { branchId },
            });
            success_interceptor_1.SuccessInterceptor.send(res, null, messages.branchExclusionsDeleted);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, messages.errors.deleteFailed, 500, undefined, error);
            }
        }
    }
    async getExclusionDetails(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            const exclusion = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findUnique({
                where: { id },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                            employeeId: true,
                            civilId: true,
                            phoneNumber: true,
                            email: true,
                            photoKey: true,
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
                    branch: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            if (!exclusion) {
                throw new ApplicationError_1.ApplicationError(messages.errors.exclusionNotFound, 404);
            }
            success_interceptor_1.SuccessInterceptor.send(res, exclusion, messages.retrieved);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, messages.errors.retrieveFailed, 500, undefined, error);
            }
        }
    }
    async getAllExclusions(req, res) {
        const lang = res.locals.lang || "en";
        const { page = "1", limit = "10", search, branchId, isActive } = req.query;
        try {
            const pageNumber = parseInt(page, 10);
            const limitNumber = parseInt(limit, 10);
            const skip = (pageNumber - 1) * limitNumber;
            // Build the where condition
            const where = {};
            // Add branchId filter if provided
            if (branchId) {
                where.branchId = branchId;
            }
            // Add isActive filter if provided
            if (isActive !== undefined) {
                where.isActive = isActive === "true";
            }
            // Add search conditions if provided
            if (search) {
                const searchStr = search;
                where.OR = [
                    {
                        employee: {
                            OR: [
                                { name: { contains: searchStr, mode: "insensitive" } },
                                { civilId: { contains: searchStr, mode: "insensitive" } },
                                { employeeId: { contains: searchStr, mode: "insensitive" } },
                            ],
                        },
                    },
                    {
                        branch: {
                            name: { contains: searchStr, mode: "insensitive" },
                        },
                    },
                ];
            }
            // First get all branches for structuring the response
            const branches = await index_1.prismaService.prisma.branch.findMany({
                where: branchId ? { id: branchId } : {},
                select: {
                    id: true,
                    name: true,
                },
                orderBy: {
                    name: "asc",
                },
            });
            // Get total count for pagination
            const total = await index_1.prismaService.prisma.fingerprintExcludedEmployee.count({ where });
            // Group by branches with their excluded employees
            const branchesWithExclusions = await Promise.all(branches.map(async (branch) => {
                const exclusions = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findMany({
                    where: Object.assign(Object.assign({}, where), { branchId: branch.id }),
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                civilId: true,
                                photoKey: true,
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
                    },
                    skip,
                    take: limitNumber,
                    orderBy: { createdAt: "desc" },
                });
                return {
                    branchId: branch.id,
                    branchName: branch.name,
                    exclusions: exclusions.map((exclusion) => {
                        var _a, _b;
                        return ({
                            id: exclusion.id,
                            employeeId: exclusion.employeeId,
                            employeeName: exclusion.employee.name,
                            employeeNumber: exclusion.employee.employeeId,
                            civilId: exclusion.employee.civilId,
                            photoKey: exclusion.employee.photoKey,
                            jobTitle: ((_b = (_a = exclusion.employee.jobInfo) === null || _a === void 0 ? void 0 : _a.jobTitle) === null || _b === void 0 ? void 0 : _b.name) || null,
                            reason: exclusion.reason,
                            isActive: exclusion.isActive,
                            createdAt: exclusion.createdAt,
                        });
                    }),
                };
            }));
            // Filter out branches with no exclusions
            const filteredBranches = branchesWithExclusions.filter((branch) => branch.exclusions.length > 0);
            success_interceptor_1.SuccessInterceptor.send(res, {
                data: filteredBranches,
                pagination: {
                    page: pageNumber,
                    limit: limitNumber,
                    totalItems: total,
                    totalPages: Math.ceil(total / limitNumber),
                },
            }, messages.listed);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, messages.errors.listFailed, 500, undefined, error);
        }
    }
};
exports.FingerprintExclusionController = FingerprintExclusionController;
exports.FingerprintExclusionController = FingerprintExclusionController = __decorate([
    (0, tsyringe_1.injectable)()
], FingerprintExclusionController);
//# sourceMappingURL=fingerprint-exclusion.controller.js.map