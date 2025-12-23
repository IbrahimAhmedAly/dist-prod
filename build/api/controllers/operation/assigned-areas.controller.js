"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignedAreasController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const assignedAreaMessages = {
    created: {
        en: "Assigned area created successfully",
        ar: "تم إنشاء المنطقة المحددة بنجاح",
    },
    updated: {
        en: "Assigned area updated successfully",
        ar: "تم تحديث المنطقة المحددة بنجاح",
    },
    deleted: {
        en: "Assigned area deleted successfully",
        ar: "تم حذف المنطقة المحددة بنجاح",
    },
    retrieved: {
        en: "Assigned areas retrieved successfully",
        ar: "تم استرجاع المناطق المحددة بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create assigned area",
            ar: "فشل في إنشاء المنطقة المحددة",
        },
        updateFailed: {
            en: "Failed to update assigned area",
            ar: "فشل في تحديث المنطقة المحددة",
        },
        deleteFailed: {
            en: "Failed to delete assigned area",
            ar: "فشل في حذف المنطقة المحددة",
        },
        retrieveFailed: {
            en: "Failed to retrieve assigned areas",
            ar: "فشل في استرجاع المناطق المحددة",
        },
        notFound: {
            en: "Assigned area not found",
            ar: "المنطقة المحددة غير موجودة",
        },
        nameExists: {
            en: "Assigned area with this name already exists",
            ar: "توجد منطقة محددة بهذا الاسم بالفعل",
        },
    },
};
let AssignedAreasController = class AssignedAreasController {
    constructor() {
        // Create assigned area
        this.createAssignedArea = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if area with same name already exists
                const existingArea = await index_1.prismaService.prisma.assignedArea.findFirst({
                    where: {
                        OR: [{ nameEn: data.nameEn }, { nameAr: data.nameAr }],
                        isActive: true,
                    },
                });
                if (existingArea) {
                    throw new ApplicationError_1.ApplicationError(assignedAreaMessages.errors.nameExists, 400);
                }
                const assignedArea = await index_1.prismaService.prisma.assignedArea.create({
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                        description: data.description,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, assignedArea, assignedAreaMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, assignedAreaMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get assigned areas
        this.getAssignedAreas = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, page, limit, sortBy, sortOrder } = req.query;
            try {
                // Parse pagination
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filters
                const where = {
                    isActive: true,
                };
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { nameEn: { contains: searchString, mode: "insensitive" } },
                        { nameAr: { contains: searchString, mode: "insensitive" } },
                        { description: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = { [sortField]: sortDirection };
                // Get total count
                const total = await index_1.prismaService.prisma.assignedArea.count({
                    where,
                });
                // Fetch assigned areas
                const assignedAreas = await index_1.prismaService.prisma.assignedArea.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                });
                // Format data
                const formattedAreas = assignedAreas.map((area) => ({
                    id: area.id,
                    name: lang === "ar" ? area.nameAr : area.nameEn,
                    nameEn: area.nameEn,
                    nameAr: area.nameAr,
                    description: area.description,
                    createdAt: area.createdAt,
                    updatedAt: area.updatedAt,
                }));
                const response = {
                    items: formattedAreas,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, assignedAreaMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, assignedAreaMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Get single assigned area
        this.getAssignedAreaById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const assignedArea = await index_1.prismaService.prisma.assignedArea.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!assignedArea) {
                    throw new ApplicationError_1.ApplicationError(assignedAreaMessages.errors.notFound, 404);
                }
                const formattedArea = {
                    id: assignedArea.id,
                    name: lang === "ar" ? assignedArea.nameAr : assignedArea.nameEn,
                    nameEn: assignedArea.nameEn,
                    nameAr: assignedArea.nameAr,
                    description: assignedArea.description,
                    createdAt: assignedArea.createdAt,
                    updatedAt: assignedArea.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedArea, assignedAreaMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, assignedAreaMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update assigned area
        this.updateAssignedArea = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing area
                const existingArea = await index_1.prismaService.prisma.assignedArea.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingArea) {
                    throw new ApplicationError_1.ApplicationError(assignedAreaMessages.errors.notFound, 404);
                }
                // Check if another area with same name exists
                if (data.nameEn || data.nameAr) {
                    const duplicateArea = await index_1.prismaService.prisma.assignedArea.findFirst({
                        where: {
                            OR: [
                                ...(data.nameEn ? [{ nameEn: data.nameEn }] : []),
                                ...(data.nameAr ? [{ nameAr: data.nameAr }] : []),
                            ],
                            id: { not: id },
                            isActive: true,
                        },
                    });
                    if (duplicateArea) {
                        throw new ApplicationError_1.ApplicationError(assignedAreaMessages.errors.nameExists, 400);
                    }
                }
                // Update area
                const updatedArea = await index_1.prismaService.prisma.assignedArea.update({
                    where: { id },
                    data: Object.assign(Object.assign(Object.assign({}, (data.nameEn && { nameEn: data.nameEn })), (data.nameAr && { nameAr: data.nameAr })), (data.description !== undefined && {
                        description: data.description,
                    })),
                });
                const formattedArea = {
                    id: updatedArea.id,
                    name: lang === "ar" ? updatedArea.nameAr : updatedArea.nameEn,
                    nameEn: updatedArea.nameEn,
                    nameAr: updatedArea.nameAr,
                    description: updatedArea.description,
                    createdAt: updatedArea.createdAt,
                    updatedAt: updatedArea.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedArea, assignedAreaMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, assignedAreaMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete assigned area
        this.deleteAssignedArea = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find area to ensure it exists
                const area = await index_1.prismaService.prisma.assignedArea.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!area) {
                    throw new ApplicationError_1.ApplicationError(assignedAreaMessages.errors.notFound, 404);
                }
                // Soft delete
                await index_1.prismaService.prisma.assignedArea.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, assignedAreaMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, assignedAreaMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.AssignedAreasController = AssignedAreasController;
exports.AssignedAreasController = AssignedAreasController = __decorate([
    (0, tsyringe_1.injectable)()
], AssignedAreasController);
//# sourceMappingURL=assigned-areas.controller.js.map