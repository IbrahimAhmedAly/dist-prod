"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NursesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const nurseMessages = {
    created: {
        en: "Nurse assigned successfully",
        ar: "تم تعيين الممرضة بنجاح",
    },
    updated: {
        en: "Nurse assignment updated successfully",
        ar: "تم تحديث تعيين الممرضة بنجاح",
    },
    deleted: {
        en: "Nurse assignment deleted successfully",
        ar: "تم حذف تعيين الممرضة بنجاح",
    },
    retrieved: {
        en: "Nurses retrieved successfully",
        ar: "تم استرجاع الممرضات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to assign nurse",
            ar: "فشل في تعيين الممرضة",
        },
        updateFailed: {
            en: "Failed to update nurse assignment",
            ar: "فشل في تحديث تعيين الممرضة",
        },
        deleteFailed: {
            en: "Failed to delete nurse assignment",
            ar: "فشل في حذف تعيين الممرضة",
        },
        retrieveFailed: {
            en: "Failed to retrieve nurses",
            ar: "فشل في استرجاع الممرضات",
        },
        notFound: {
            en: "Nurse assignment not found",
            ar: "تعيين الممرضة غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        branchNotFound: {
            en: "Branch not found",
            ar: "الفرع غير موجود",
        },
        duplicateAssignment: {
            en: "Employee is already assigned as a nurse in this branch",
            ar: "الموظف معين بالفعل كممرضة في هذا الفرع",
        },
    },
};
let NursesController = class NursesController {
    constructor() {
        // Create nurse assignment
        this.createNurse = async (req, res) => {
            var _a, _b, _c, _d;
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate required entities exist
                const [employee, branch] = await Promise.all([
                    index_1.prismaService.prisma.employee.findFirst({
                        where: { id: data.employeeId, isActive: true },
                    }),
                    index_1.prismaService.prisma.branch.findFirst({
                        where: { id: data.branchId, isActive: true },
                    }),
                ]);
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(nurseMessages.errors.employeeNotFound, 404);
                }
                if (!branch) {
                    throw new ApplicationError_1.ApplicationError(nurseMessages.errors.branchNotFound, 404);
                }
                // Check for duplicate assignment
                const existingAssignment = await index_1.prismaService.prisma.nurse.findFirst({
                    where: {
                        employeeId: data.employeeId,
                        branchId: data.branchId,
                        isActive: true,
                    },
                });
                if (existingAssignment) {
                    throw new ApplicationError_1.ApplicationError(nurseMessages.errors.duplicateAssignment, 400);
                }
                // Create nurse assignment
                const nurse = await index_1.prismaService.prisma.nurse.create({
                    data: {
                        employeeId: data.employeeId,
                        branchId: data.branchId,
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                employeeId: true,
                                name: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                        branch: {
                            select: { id: true, name: true, branchId: true },
                        },
                    },
                });
                // Format response to match UI
                const formattedNurse = {
                    id: nurse.id,
                    nurseName: ((_a = nurse.employee) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                    employeeId: ((_b = nurse.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "N/A",
                    branchName: ((_c = nurse.branch) === null || _c === void 0 ? void 0 : _c.name) || "Unknown",
                    phoneNumber: ((_d = nurse.employee) === null || _d === void 0 ? void 0 : _d.phoneNumber) || "N/A",
                    createdAt: nurse.createdAt,
                    updatedAt: nurse.updatedAt,
                    // Include full data for forms
                    employeeData: nurse.employee,
                    branchData: nurse.branch,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedNurse, nurseMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, nurseMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get nurses
        this.getNurses = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, branchId, page, limit, sortBy, sortOrder } = req.query;
            try {
                // Parse pagination
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filters
                const where = {
                    isActive: true,
                };
                if (branchId)
                    where.branchId = branchId;
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        {
                            employee: { name: { contains: searchString, mode: "insensitive" } },
                        },
                        {
                            employee: {
                                employeeId: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            branch: { name: { contains: searchString, mode: "insensitive" } },
                        },
                    ];
                }
                // Sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = { [sortField]: sortDirection };
                // Get total count
                const total = await index_1.prismaService.prisma.nurse.count({
                    where,
                });
                // Fetch nurses with all relations
                const nurses = await index_1.prismaService.prisma.nurse.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        employee: {
                            select: {
                                id: true,
                                employeeId: true,
                                name: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                        branch: {
                            select: { id: true, name: true, branchId: true },
                        },
                    },
                });
                // Format data to match UI structure
                const formattedNurses = nurses.map((nurse) => {
                    var _a, _b, _c, _d;
                    return ({
                        id: nurse.id,
                        nurseName: ((_a = nurse.employee) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                        employeeId: ((_b = nurse.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "N/A",
                        branchName: ((_c = nurse.branch) === null || _c === void 0 ? void 0 : _c.name) || "Unknown",
                        phoneNumber: ((_d = nurse.employee) === null || _d === void 0 ? void 0 : _d.phoneNumber) || "N/A",
                        createdAt: nurse.createdAt,
                        updatedAt: nurse.updatedAt,
                        // Include full data for modal view
                        employeeData: nurse.employee,
                        branchData: nurse.branch,
                    });
                });
                const response = {
                    items: formattedNurses,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, nurseMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, nurseMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Get single nurse
        this.getNurseById = async (req, res) => {
            var _a, _b, _c, _d;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const nurse = await index_1.prismaService.prisma.nurse.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                employeeId: true,
                                name: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                        branch: {
                            select: { id: true, name: true, branchId: true },
                        },
                    },
                });
                if (!nurse) {
                    throw new ApplicationError_1.ApplicationError(nurseMessages.errors.notFound, 404);
                }
                const formattedNurse = {
                    id: nurse.id,
                    nurseName: ((_a = nurse.employee) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                    employeeId: ((_b = nurse.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "N/A",
                    branchName: ((_c = nurse.branch) === null || _c === void 0 ? void 0 : _c.name) || "Unknown",
                    phoneNumber: ((_d = nurse.employee) === null || _d === void 0 ? void 0 : _d.phoneNumber) || "N/A",
                    createdAt: nurse.createdAt,
                    updatedAt: nurse.updatedAt,
                    employeeData: nurse.employee,
                    branchData: nurse.branch,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedNurse, nurseMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, nurseMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update nurse assignment
        this.updateNurse = async (req, res) => {
            var _a, _b, _c, _d;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing assignment
                const existingNurse = await index_1.prismaService.prisma.nurse.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingNurse) {
                    throw new ApplicationError_1.ApplicationError(nurseMessages.errors.notFound, 404);
                }
                // Validate entities if being updated
                if (data.employeeId || data.branchId) {
                    const [employee, branch] = await Promise.all([
                        data.employeeId
                            ? index_1.prismaService.prisma.employee.findFirst({
                                where: { id: data.employeeId, isActive: true },
                            })
                            : null,
                        data.branchId
                            ? index_1.prismaService.prisma.branch.findFirst({
                                where: { id: data.branchId, isActive: true },
                            })
                            : null,
                    ]);
                    if (data.employeeId && !employee) {
                        throw new ApplicationError_1.ApplicationError(nurseMessages.errors.employeeNotFound, 404);
                    }
                    if (data.branchId && !branch) {
                        throw new ApplicationError_1.ApplicationError(nurseMessages.errors.branchNotFound, 404);
                    }
                }
                // Update assignment
                const updatedNurse = await index_1.prismaService.prisma.nurse.update({
                    where: { id },
                    data: Object.assign(Object.assign({}, (data.employeeId && { employeeId: data.employeeId })), (data.branchId && { branchId: data.branchId })),
                    include: {
                        employee: {
                            select: {
                                id: true,
                                employeeId: true,
                                name: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                        branch: {
                            select: { id: true, name: true, branchId: true },
                        },
                    },
                });
                const formattedNurse = {
                    id: updatedNurse.id,
                    nurseName: ((_a = updatedNurse.employee) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                    employeeId: ((_b = updatedNurse.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "N/A",
                    branchName: ((_c = updatedNurse.branch) === null || _c === void 0 ? void 0 : _c.name) || "Unknown",
                    phoneNumber: ((_d = updatedNurse.employee) === null || _d === void 0 ? void 0 : _d.phoneNumber) || "N/A",
                    createdAt: updatedNurse.createdAt,
                    updatedAt: updatedNurse.updatedAt,
                    employeeData: updatedNurse.employee,
                    branchData: updatedNurse.branch,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedNurse, nurseMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, nurseMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete nurse assignment
        this.deleteNurse = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find assignment to ensure it exists
                const nurse = await index_1.prismaService.prisma.nurse.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!nurse) {
                    throw new ApplicationError_1.ApplicationError(nurseMessages.errors.notFound, 404);
                }
                // Soft delete
                await index_1.prismaService.prisma.nurse.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, nurseMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, nurseMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.NursesController = NursesController;
exports.NursesController = NursesController = __decorate([
    (0, tsyringe_1.injectable)()
], NursesController);
//# sourceMappingURL=nurses.controller.js.map