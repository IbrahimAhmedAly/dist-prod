"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OperationDepartmentsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const operationDepartmentMessages = {
    created: {
        en: "Operation department assignment created successfully",
        ar: "تم إنشاء تعيين قسم العمليات بنجاح",
    },
    updated: {
        en: "Operation department assignment updated successfully",
        ar: "تم تحديث تعيين قسم العمليات بنجاح",
    },
    deleted: {
        en: "Operation department assignment deleted successfully",
        ar: "تم حذف تعيين قسم العمليات بنجاح",
    },
    retrieved: {
        en: "Operation department assignments retrieved successfully",
        ar: "تم استرجاع تعيينات قسم العمليات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create operation department assignment",
            ar: "فشل في إنشاء تعيين قسم العمليات",
        },
        updateFailed: {
            en: "Failed to update operation department assignment",
            ar: "فشل في تحديث تعيين قسم العمليات",
        },
        deleteFailed: {
            en: "Failed to delete operation department assignment",
            ar: "فشل في حذف تعيين قسم العمليات",
        },
        retrieveFailed: {
            en: "Failed to retrieve operation department assignments",
            ar: "فشل في استرجاع تعيينات قسم العمليات",
        },
        notFound: {
            en: "Operation department assignment not found",
            ar: "تعيين قسم العمليات غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        departmentNotFound: {
            en: "Department not found",
            ar: "القسم غير موجود",
        },
        jobTitleNotFound: {
            en: "Job title not found",
            ar: "المسمى الوظيفي غير موجود",
        },
        branchNotFound: {
            en: "One or more branches not found",
            ar: "فرع واحد أو أكثر غير موجود",
        },
        duplicateAssignment: {
            en: "Employee already assigned to this department and job title",
            ar: "الموظف مُعين بالفعل لهذا القسم والمسمى الوظيفي",
        },
        noBranchesSelected: {
            en: "At least one branch must be selected",
            ar: "يجب اختيار فرع واحد على الأقل",
        },
    },
};
let OperationDepartmentsController = class OperationDepartmentsController {
    constructor() {
        // Create operation department assignment
        this.createOperationDepartment = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate required entities exist
                const [employee, department, jobTitle] = await Promise.all([
                    index_1.prismaService.prisma.employee.findFirst({
                        where: { id: data.employeeId, isActive: true },
                    }),
                    index_1.prismaService.prisma.department.findFirst({
                        where: { id: data.departmentId, isActive: true },
                    }),
                    index_1.prismaService.prisma.jobTitle.findFirst({
                        where: { id: data.jobTitleId, isActive: true },
                    }),
                ]);
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.employeeNotFound, 404);
                }
                if (!department) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.departmentNotFound, 404);
                }
                if (!jobTitle) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.jobTitleNotFound, 404);
                }
                // Validate branches exist
                if (!data.branchIds || data.branchIds.length === 0) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.noBranchesSelected, 400);
                }
                const branches = await index_1.prismaService.prisma.branch.findMany({
                    where: {
                        id: { in: data.branchIds },
                        isActive: true,
                    },
                });
                if (branches.length !== data.branchIds.length) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.branchNotFound, 404);
                }
                // Check for duplicate assignment
                const existingAssignment = await index_1.prismaService.prisma.operationDepartment.findFirst({
                    where: {
                        employeeId: data.employeeId,
                        departmentId: data.departmentId,
                        jobTitleId: data.jobTitleId,
                        isActive: true,
                    },
                });
                if (existingAssignment) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.duplicateAssignment, 400);
                }
                // Create operation department assignment with branches
                const operationDepartment = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Create the operation department assignment
                    const assignment = await tx.operationDepartment.create({
                        data: {
                            employeeId: data.employeeId,
                            departmentId: data.departmentId,
                            jobTitleId: data.jobTitleId,
                        },
                    });
                    // Add branch assignments
                    await tx.operationDepartmentBranch.createMany({
                        data: data.branchIds.map((branchId) => ({
                            operationDepartmentId: assignment.id,
                            branchId: branchId,
                        })),
                    });
                    return assignment;
                });
                // Fetch the complete assignment with relations
                const completeAssignment = await index_1.prismaService.prisma.operationDepartment.findUnique({
                    where: { id: operationDepartment.id },
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        department: {
                            select: { id: true, name: true },
                        },
                        jobTitle: {
                            select: { id: true, name: true },
                        },
                        branches: {
                            include: {
                                branch: {
                                    select: { id: true, name: true, branchId: true },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, completeAssignment, operationDepartmentMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, operationDepartmentMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get operation department assignments (matches your table structure)
        this.getOperationDepartments = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, departmentId, jobTitleId, employeeId, page, limit, sortBy, sortOrder, } = req.query;
            try {
                // Parse pagination
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filters
                const where = {
                    isActive: true,
                };
                if (departmentId)
                    where.departmentId = departmentId;
                if (jobTitleId)
                    where.jobTitleId = jobTitleId;
                if (employeeId)
                    where.employeeId = employeeId;
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        {
                            employee: { name: { contains: searchString, mode: "insensitive" } },
                        },
                        {
                            department: {
                                name: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            jobTitle: { name: { contains: searchString, mode: "insensitive" } },
                        },
                    ];
                }
                // Sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = { [sortField]: sortDirection };
                // Get total count
                const total = await index_1.prismaService.prisma.operationDepartment.count({
                    where,
                });
                // Fetch assignments with all relations
                const assignments = await index_1.prismaService.prisma.operationDepartment.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        department: {
                            select: { id: true, name: true },
                        },
                        jobTitle: {
                            select: { id: true, name: true },
                        },
                        branches: {
                            include: {
                                branch: {
                                    select: { id: true, name: true, branchId: true },
                                },
                            },
                        },
                    },
                });
                // Format data to match your UI structure
                const formattedAssignments = assignments.map((assignment) => {
                    var _a, _b, _c, _d;
                    const branchNames = assignment.branches
                        .map((b) => b.branch.name)
                        .join(", ");
                    const branchCount = assignment.branches.length;
                    return {
                        id: assignment.id,
                        employee: ((_a = assignment.employee) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                        employeeId: ((_b = assignment.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "N/A",
                        department: ((_c = assignment.department) === null || _c === void 0 ? void 0 : _c.name) || "Unknown",
                        jobTitle: ((_d = assignment.jobTitle) === null || _d === void 0 ? void 0 : _d.name) || "Unknown",
                        noOfBranches: branchCount,
                        branchesNames: branchNames,
                        createdAt: assignment.createdAt,
                        updatedAt: assignment.updatedAt,
                        // Include full data for modal view
                        employeeData: assignment.employee,
                        departmentData: assignment.department,
                        jobTitleData: assignment.jobTitle,
                        branchesData: assignment.branches.map((b) => b.branch),
                    };
                });
                const response = {
                    items: formattedAssignments,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, operationDepartmentMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, operationDepartmentMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Get single operation department assignment
        this.getOperationDepartmentById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const assignment = await index_1.prismaService.prisma.operationDepartment.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        department: {
                            select: { id: true, name: true },
                        },
                        jobTitle: {
                            select: { id: true, name: true },
                        },
                        branches: {
                            include: {
                                branch: {
                                    select: { id: true, name: true, branchId: true },
                                },
                            },
                        },
                    },
                });
                if (!assignment) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.notFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, assignment, operationDepartmentMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, operationDepartmentMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update operation department assignment
        this.updateOperationDepartment = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing assignment
                const existingAssignment = await index_1.prismaService.prisma.operationDepartment.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingAssignment) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.notFound, 404);
                }
                // Validate entities if being updated
                if (data.employeeId || data.departmentId || data.jobTitleId) {
                    const [employee, department, jobTitle] = await Promise.all([
                        data.employeeId
                            ? index_1.prismaService.prisma.employee.findFirst({
                                where: { id: data.employeeId, isActive: true },
                            })
                            : null,
                        data.departmentId
                            ? index_1.prismaService.prisma.department.findFirst({
                                where: { id: data.departmentId, isActive: true },
                            })
                            : null,
                        data.jobTitleId
                            ? index_1.prismaService.prisma.jobTitle.findFirst({
                                where: { id: data.jobTitleId, isActive: true },
                            })
                            : null,
                    ]);
                    if (data.employeeId && !employee) {
                        throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.employeeNotFound, 404);
                    }
                    if (data.departmentId && !department) {
                        throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.departmentNotFound, 404);
                    }
                    if (data.jobTitleId && !jobTitle) {
                        throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.jobTitleNotFound, 404);
                    }
                }
                // Validate branches if being updated
                if (data.branchIds) {
                    if (data.branchIds.length === 0) {
                        throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.noBranchesSelected, 400);
                    }
                    const branches = await index_1.prismaService.prisma.branch.findMany({
                        where: {
                            id: { in: data.branchIds },
                            isActive: true,
                        },
                    });
                    if (branches.length !== data.branchIds.length) {
                        throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.branchNotFound, 404);
                    }
                }
                // Update assignment in transaction
                const updatedAssignment = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Build update data
                    const updateData = {};
                    if (data.employeeId)
                        updateData.employeeId = data.employeeId;
                    if (data.departmentId)
                        updateData.departmentId = data.departmentId;
                    if (data.jobTitleId)
                        updateData.jobTitleId = data.jobTitleId;
                    // Update the assignment
                    const assignment = await tx.operationDepartment.update({
                        where: { id },
                        data: updateData,
                    });
                    // Handle branch updates if provided
                    if (data.branchIds !== undefined) {
                        // Delete existing branch assignments
                        await tx.operationDepartmentBranch.deleteMany({
                            where: { operationDepartmentId: id },
                        });
                        // Add new branch assignments
                        if (data.branchIds.length > 0) {
                            await tx.operationDepartmentBranch.createMany({
                                data: data.branchIds.map((branchId) => ({
                                    operationDepartmentId: id,
                                    branchId: branchId,
                                })),
                            });
                        }
                    }
                    return assignment;
                });
                // Fetch updated assignment with relations
                const completeAssignment = await index_1.prismaService.prisma.operationDepartment.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        department: {
                            select: { id: true, name: true },
                        },
                        jobTitle: {
                            select: { id: true, name: true },
                        },
                        branches: {
                            include: {
                                branch: {
                                    select: { id: true, name: true, branchId: true },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, completeAssignment, operationDepartmentMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, operationDepartmentMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete operation department assignment
        this.deleteOperationDepartment = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find assignment to ensure it exists
                const assignment = await index_1.prismaService.prisma.operationDepartment.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!assignment) {
                    throw new ApplicationError_1.ApplicationError(operationDepartmentMessages.errors.notFound, 404);
                }
                // Soft delete (set isActive to false)
                await index_1.prismaService.prisma.operationDepartment.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, operationDepartmentMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, operationDepartmentMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.OperationDepartmentsController = OperationDepartmentsController;
exports.OperationDepartmentsController = OperationDepartmentsController = __decorate([
    (0, tsyringe_1.injectable)()
], OperationDepartmentsController);
//# sourceMappingURL=operation-departments.controller.js.map