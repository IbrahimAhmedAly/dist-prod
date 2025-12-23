"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityTypesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const activityTypeMessages = {
    created: {
        en: "Activity type created successfully",
        ar: "تم إنشاء نوع النشاط بنجاح",
    },
    updated: {
        en: "Activity type updated successfully",
        ar: "تم تحديث نوع النشاط بنجاح",
    },
    deleted: {
        en: "Activity type deleted successfully",
        ar: "تم حذف نوع النشاط بنجاح",
    },
    retrieved: {
        en: "Activity types retrieved successfully",
        ar: "تم استرجاع أنواع الأنشطة بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create activity type",
            ar: "فشل في إنشاء نوع النشاط",
        },
        updateFailed: {
            en: "Failed to update activity type",
            ar: "فشل في تحديث نوع النشاط",
        },
        deleteFailed: {
            en: "Failed to delete activity type",
            ar: "فشل في حذف نوع النشاط",
        },
        retrieveFailed: {
            en: "Failed to retrieve activity types",
            ar: "فشل في استرجاع أنواع الأنشطة",
        },
        activityTypeNotFound: {
            en: "Activity type not found",
            ar: "نوع النشاط غير موجود",
        },
        nameEnAlreadyExists: {
            en: "An activity type with this English name already exists",
            ar: "يوجد نوع نشاط بهذا الاسم الإنجليزي بالفعل",
        },
        nameArAlreadyExists: {
            en: "An activity type with this Arabic name already exists",
            ar: "يوجد نوع نشاط بهذا الاسم العربي بالفعل",
        },
        hasRelatedActivities: {
            en: "Cannot delete activity type that has related activities",
            ar: "لا يمكن حذف نوع النشاط الذي له أنشطة مرتبطة",
        },
    },
};
let ActivityTypesController = class ActivityTypesController {
    constructor() {
        // Check if English name already exists
        this.checkNameEnExists = async (nameEn, excludeId) => {
            const existing = await index_1.prismaService.prisma.activityType.findFirst({
                where: Object.assign({ nameEn: nameEn, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existing;
        };
        // Check if Arabic name already exists
        this.checkNameArExists = async (nameAr, excludeId) => {
            const existing = await index_1.prismaService.prisma.activityType.findFirst({
                where: Object.assign({ nameAr: nameAr, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existing;
        };
        this.createActivityType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if English name already exists
                const nameEnExists = await this.checkNameEnExists(data.nameEn);
                if (nameEnExists) {
                    throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.nameEnAlreadyExists, 400);
                }
                // Check if Arabic name already exists
                const nameArExists = await this.checkNameArExists(data.nameAr);
                if (nameArExists) {
                    throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.nameArAlreadyExists, 400);
                }
                // Create activity type
                const activityType = await index_1.prismaService.prisma.activityType.create({
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, activityType, activityTypeMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityTypeMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getActivityTypes = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, page, limit, sortBy, sortOrder } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { nameEn: { contains: searchString, mode: "insensitive" } },
                        { nameAr: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Build sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.activityType.count({ where });
                // Fetch paginated activity types
                const activityTypes = await index_1.prismaService.prisma.activityType.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        _count: {
                            select: {
                                activities: true,
                            },
                        },
                    },
                });
                // Format response with pagination
                const response = {
                    items: activityTypes,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    summary: {
                        totalActive: total,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, activityTypeMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, activityTypeMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getActivityTypeById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get activity type by id
                const activityType = await index_1.prismaService.prisma.activityType.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        _count: {
                            select: {
                                activities: true,
                            },
                        },
                    },
                });
                if (!activityType) {
                    throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.activityTypeNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, activityType, activityTypeMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityTypeMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateActivityType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing activity type
                const existingActivityType = await index_1.prismaService.prisma.activityType.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingActivityType) {
                    throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.activityTypeNotFound, 404);
                }
                // Check if English name already exists (if being updated)
                if (data.nameEn && data.nameEn !== existingActivityType.nameEn) {
                    const nameEnExists = await this.checkNameEnExists(data.nameEn, id);
                    if (nameEnExists) {
                        throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.nameEnAlreadyExists, 400);
                    }
                }
                // Check if Arabic name already exists (if being updated)
                if (data.nameAr && data.nameAr !== existingActivityType.nameAr) {
                    const nameArExists = await this.checkNameArExists(data.nameAr, id);
                    if (nameArExists) {
                        throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.nameArAlreadyExists, 400);
                    }
                }
                // Build update data
                const updateData = {};
                if (data.nameEn)
                    updateData.nameEn = data.nameEn;
                if (data.nameAr)
                    updateData.nameAr = data.nameAr;
                // Update activity type
                const updatedActivityType = await index_1.prismaService.prisma.activityType.update({
                    where: { id },
                    data: updateData,
                    include: {
                        _count: {
                            select: {
                                activities: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedActivityType, activityTypeMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityTypeMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteActivityType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find activity type to ensure it exists
                const activityType = await index_1.prismaService.prisma.activityType.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        _count: {
                            select: {
                                activities: true,
                            },
                        },
                    },
                });
                if (!activityType) {
                    throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.activityTypeNotFound, 404);
                }
                // Check if there are related activities
                if (activityType._count.activities > 0) {
                    throw new ApplicationError_1.ApplicationError(activityTypeMessages.errors.hasRelatedActivities, 400);
                }
                // Soft delete by setting isActive to false
                await index_1.prismaService.prisma.activityType.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, activityTypeMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityTypeMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ActivityTypesController = ActivityTypesController;
exports.ActivityTypesController = ActivityTypesController = __decorate([
    (0, tsyringe_1.injectable)()
], ActivityTypesController);
//# sourceMappingURL=activitytypes.controller.js.map