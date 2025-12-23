"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportRolesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const supportRoleMessages = {
    created: {
        en: "Support role created successfully",
        ar: "تم إنشاء دور الدعم بنجاح",
    },
    updated: {
        en: "Support role updated successfully",
        ar: "تم تحديث دور الدعم بنجاح",
    },
    deleted: {
        en: "Support role deleted successfully",
        ar: "تم حذف دور الدعم بنجاح",
    },
    retrieved: {
        en: "Support roles retrieved successfully",
        ar: "تم استرجاع أدوار الدعم بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create support role",
            ar: "فشل في إنشاء دور الدعم",
        },
        updateFailed: {
            en: "Failed to update support role",
            ar: "فشل في تحديث دور الدعم",
        },
        deleteFailed: {
            en: "Failed to delete support role",
            ar: "فشل في حذف دور الدعم",
        },
        retrieveFailed: {
            en: "Failed to retrieve support roles",
            ar: "فشل في استرجاع أدوار الدعم",
        },
        notFound: {
            en: "Support role not found",
            ar: "دور الدعم غير موجود",
        },
        nameExists: {
            en: "Support role with this name already exists",
            ar: "يوجد دور دعم بهذا الاسم بالفعل",
        },
    },
};
let SupportRolesController = class SupportRolesController {
    constructor() {
        // Create support role
        this.createSupportRole = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if role with same name already exists
                const existingRole = await index_1.prismaService.prisma.supportRole.findFirst({
                    where: {
                        OR: [{ nameEn: data.nameEn }, { nameAr: data.nameAr }],
                        isActive: true,
                    },
                });
                if (existingRole) {
                    throw new ApplicationError_1.ApplicationError(supportRoleMessages.errors.nameExists, 400);
                }
                const supportRole = await index_1.prismaService.prisma.supportRole.create({
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                        description: data.description,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, supportRole, supportRoleMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, supportRoleMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get support roles
        this.getSupportRoles = async (req, res) => {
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
                const total = await index_1.prismaService.prisma.supportRole.count({
                    where,
                });
                // Fetch support roles
                const supportRoles = await index_1.prismaService.prisma.supportRole.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                });
                // Format data
                const formattedRoles = supportRoles.map((role) => ({
                    id: role.id,
                    name: lang === "ar" ? role.nameAr : role.nameEn,
                    nameEn: role.nameEn,
                    nameAr: role.nameAr,
                    description: role.description,
                    createdAt: role.createdAt,
                    updatedAt: role.updatedAt,
                }));
                const response = {
                    items: formattedRoles,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, supportRoleMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, supportRoleMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Get single support role
        this.getSupportRoleById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const supportRole = await index_1.prismaService.prisma.supportRole.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!supportRole) {
                    throw new ApplicationError_1.ApplicationError(supportRoleMessages.errors.notFound, 404);
                }
                const formattedRole = {
                    id: supportRole.id,
                    name: lang === "ar" ? supportRole.nameAr : supportRole.nameEn,
                    nameEn: supportRole.nameEn,
                    nameAr: supportRole.nameAr,
                    description: supportRole.description,
                    createdAt: supportRole.createdAt,
                    updatedAt: supportRole.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedRole, supportRoleMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, supportRoleMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update support role
        this.updateSupportRole = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing role
                const existingRole = await index_1.prismaService.prisma.supportRole.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingRole) {
                    throw new ApplicationError_1.ApplicationError(supportRoleMessages.errors.notFound, 404);
                }
                // Check if another role with same name exists
                if (data.nameEn || data.nameAr) {
                    const duplicateRole = await index_1.prismaService.prisma.supportRole.findFirst({
                        where: {
                            OR: [
                                ...(data.nameEn ? [{ nameEn: data.nameEn }] : []),
                                ...(data.nameAr ? [{ nameAr: data.nameAr }] : []),
                            ],
                            id: { not: id },
                            isActive: true,
                        },
                    });
                    if (duplicateRole) {
                        throw new ApplicationError_1.ApplicationError(supportRoleMessages.errors.nameExists, 400);
                    }
                }
                // Update role
                const updatedRole = await index_1.prismaService.prisma.supportRole.update({
                    where: { id },
                    data: Object.assign(Object.assign(Object.assign({}, (data.nameEn && { nameEn: data.nameEn })), (data.nameAr && { nameAr: data.nameAr })), (data.description !== undefined && {
                        description: data.description,
                    })),
                });
                const formattedRole = {
                    id: updatedRole.id,
                    name: lang === "ar" ? updatedRole.nameAr : updatedRole.nameEn,
                    nameEn: updatedRole.nameEn,
                    nameAr: updatedRole.nameAr,
                    description: updatedRole.description,
                    createdAt: updatedRole.createdAt,
                    updatedAt: updatedRole.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedRole, supportRoleMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, supportRoleMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete support role
        this.deleteSupportRole = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find role to ensure it exists
                const role = await index_1.prismaService.prisma.supportRole.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!role) {
                    throw new ApplicationError_1.ApplicationError(supportRoleMessages.errors.notFound, 404);
                }
                // Soft delete
                await index_1.prismaService.prisma.supportRole.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, supportRoleMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, supportRoleMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.SupportRolesController = SupportRolesController;
exports.SupportRolesController = SupportRolesController = __decorate([
    (0, tsyringe_1.injectable)()
], SupportRolesController);
//# sourceMappingURL=support-roles.controller.js.map