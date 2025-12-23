"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivitiesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const client_1 = require("@prisma/client");
const activityMessages = {
    created: {
        en: "Activity created successfully",
        ar: "تم إنشاء النشاط بنجاح",
    },
    updated: {
        en: "Activity updated successfully",
        ar: "تم تحديث النشاط بنجاح",
    },
    deleted: {
        en: "Activity deleted successfully",
        ar: "تم حذف النشاط بنجاح",
    },
    retrieved: {
        en: "Activities retrieved successfully",
        ar: "تم استرجاع الأنشطة بنجاح",
    },
    statusUpdated: {
        en: "Activity status updated successfully",
        ar: "تم تحديث حالة النشاط بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create activity",
            ar: "فشل في إنشاء النشاط",
        },
        updateFailed: {
            en: "Failed to update activity",
            ar: "فشل في تحديث النشاط",
        },
        deleteFailed: {
            en: "Failed to delete activity",
            ar: "فشل في حذف النشاط",
        },
        retrieveFailed: {
            en: "Failed to retrieve activities",
            ar: "فشل في استرجاع الأنشطة",
        },
        activityNotFound: {
            en: "Activity not found",
            ar: "النشاط غير موجود",
        },
        activityTypeNotFound: {
            en: "Activity type not found",
            ar: "نوع النشاط غير موجود",
        },
        dealNotFound: {
            en: "Deal not found",
            ar: "الصفقة غير موجودة",
        },
        ownerNotFound: {
            en: "Owner (employee) not found",
            ar: "المالك (الموظف) غير موجود",
        },
        invalidDateRange: {
            en: "End date must be after start date",
            ar: "يجب أن يكون تاريخ النهاية بعد تاريخ البداية",
        },
    },
};
let ActivitiesController = class ActivitiesController {
    constructor() {
        // Check if activity type exists and is active
        this.checkActivityTypeExists = async (activityTypeId) => {
            const activityType = await index_1.prismaService.prisma.activityType.findFirst({
                where: {
                    id: activityTypeId,
                    isActive: true,
                },
            });
            return !!activityType;
        };
        // Check if deal exists and is active
        this.checkDealExists = async (dealId) => {
            const deal = await index_1.prismaService.prisma.deal.findFirst({
                where: {
                    id: dealId,
                    isActive: true,
                },
            });
            return !!deal;
        };
        // Check if owner (employee) exists and is active
        this.checkOwnerExists = async (ownerId) => {
            const owner = await index_1.prismaService.prisma.employee.findFirst({
                where: {
                    id: ownerId,
                    isActive: true,
                    isDeleted: false,
                },
            });
            return !!owner;
        };
        this.createActivity = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate activity type exists
                const activityTypeExists = await this.checkActivityTypeExists(data.activityTypeId);
                if (!activityTypeExists) {
                    throw new ApplicationError_1.ApplicationError(activityMessages.errors.activityTypeNotFound, 404);
                }
                // Validate deal exists (if provided)
                if (data.dealId) {
                    const dealExists = await this.checkDealExists(data.dealId);
                    if (!dealExists) {
                        throw new ApplicationError_1.ApplicationError(activityMessages.errors.dealNotFound, 404);
                    }
                }
                // Validate owner exists (if provided)
                if (data.ownerId) {
                    const ownerExists = await this.checkOwnerExists(data.ownerId);
                    if (!ownerExists) {
                        throw new ApplicationError_1.ApplicationError(activityMessages.errors.ownerNotFound, 404);
                    }
                }
                // Validate date range
                const startDate = new Date(data.startDate);
                const endDate = new Date(data.endDate);
                if (endDate < startDate) {
                    throw new ApplicationError_1.ApplicationError(activityMessages.errors.invalidDateRange, 400);
                }
                // Create activity
                const activity = await index_1.prismaService.prisma.activity.create({
                    data: {
                        activityName: data.activityName,
                        startDate: startDate,
                        endDate: endDate,
                        status: data.status || client_1.ActivityStatus.OPEN,
                        activityTypeId: data.activityTypeId,
                        dealId: data.dealId || null,
                        ownerId: data.ownerId || null,
                    },
                    include: {
                        activityType: true,
                        deal: {
                            select: {
                                id: true,
                                dealName: true,
                                clientName: true,
                            },
                        },
                        owner: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, activity, activityMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getActivities = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { status, activityTypeId, dealId, ownerId, search, page, limit, sortBy, sortOrder, dateFrom, dateTo, } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                if (status)
                    where.status = status;
                if (activityTypeId)
                    where.activityTypeId = activityTypeId;
                if (dealId)
                    where.dealId = dealId;
                if (ownerId)
                    where.ownerId = ownerId;
                // Date range filter
                if (dateFrom || dateTo) {
                    where.startDate = {};
                    if (dateFrom)
                        where.startDate.gte = new Date(dateFrom);
                    if (dateTo)
                        where.startDate.lte = new Date(dateTo);
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { activityName: { contains: searchString, mode: "insensitive" } },
                        {
                            deal: {
                                dealName: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            deal: {
                                clientName: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            owner: {
                                name: { contains: searchString, mode: "insensitive" },
                            },
                        },
                    ];
                }
                // Build sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.activity.count({ where });
                // Fetch paginated activities
                const activities = await index_1.prismaService.prisma.activity.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        activityType: true,
                        deal: {
                            select: {
                                id: true,
                                dealName: true,
                                clientName: true,
                            },
                        },
                        owner: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                // Calculate summary statistics
                const [statusStats, typeStats] = await Promise.all([
                    this.getActivityCountByStatus(),
                    this.getActivityCountByType(),
                ]);
                // Format response with pagination
                const response = {
                    items: activities,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    summary: {
                        totalActive: total,
                        byStatus: statusStats,
                        byType: typeStats,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, activityMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, activityMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getActivityCountByStatus = async () => {
            const counts = await index_1.prismaService.prisma.activity.groupBy({
                by: ["status"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.status] = item._count;
                return acc;
            }, {});
        };
        this.getActivityCountByType = async () => {
            const counts = await index_1.prismaService.prisma.activity.groupBy({
                by: ["activityTypeId"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.activityTypeId] = item._count;
                return acc;
            }, {});
        };
        this.getActivityById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get activity by id
                const activity = await index_1.prismaService.prisma.activity.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        activityType: true,
                        deal: {
                            select: {
                                id: true,
                                dealName: true,
                                clientName: true,
                                dealValue: true,
                                status: true,
                            },
                        },
                        owner: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                    },
                });
                if (!activity) {
                    throw new ApplicationError_1.ApplicationError(activityMessages.errors.activityNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, activity, activityMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateActivity = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing activity
                const existingActivity = await index_1.prismaService.prisma.activity.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingActivity) {
                    throw new ApplicationError_1.ApplicationError(activityMessages.errors.activityNotFound, 404);
                }
                // Validate activity type exists (if being updated)
                if (data.activityTypeId) {
                    const activityTypeExists = await this.checkActivityTypeExists(data.activityTypeId);
                    if (!activityTypeExists) {
                        throw new ApplicationError_1.ApplicationError(activityMessages.errors.activityTypeNotFound, 404);
                    }
                }
                // Validate deal exists (if being updated)
                if (data.dealId !== undefined) {
                    if (data.dealId) {
                        const dealExists = await this.checkDealExists(data.dealId);
                        if (!dealExists) {
                            throw new ApplicationError_1.ApplicationError(activityMessages.errors.dealNotFound, 404);
                        }
                    }
                }
                // Validate owner exists (if being updated)
                if (data.ownerId !== undefined) {
                    if (data.ownerId) {
                        const ownerExists = await this.checkOwnerExists(data.ownerId);
                        if (!ownerExists) {
                            throw new ApplicationError_1.ApplicationError(activityMessages.errors.ownerNotFound, 404);
                        }
                    }
                }
                // Validate date range (if dates are being updated)
                const startDate = data.startDate
                    ? new Date(data.startDate)
                    : existingActivity.startDate;
                const endDate = data.endDate
                    ? new Date(data.endDate)
                    : existingActivity.endDate;
                if (endDate < startDate) {
                    throw new ApplicationError_1.ApplicationError(activityMessages.errors.invalidDateRange, 400);
                }
                // Build update data
                const updateData = {};
                if (data.activityName)
                    updateData.activityName = data.activityName;
                if (data.startDate)
                    updateData.startDate = new Date(data.startDate);
                if (data.endDate)
                    updateData.endDate = new Date(data.endDate);
                if (data.status)
                    updateData.status = data.status;
                if (data.activityTypeId)
                    updateData.activityTypeId = data.activityTypeId;
                if (data.dealId !== undefined)
                    updateData.dealId = data.dealId;
                if (data.ownerId !== undefined)
                    updateData.ownerId = data.ownerId;
                // Update activity
                const updatedActivity = await index_1.prismaService.prisma.activity.update({
                    where: { id },
                    data: updateData,
                    include: {
                        activityType: true,
                        deal: {
                            select: {
                                id: true,
                                dealName: true,
                                clientName: true,
                            },
                        },
                        owner: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedActivity, activityMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteActivity = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find activity to ensure it exists
                const activity = await index_1.prismaService.prisma.activity.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!activity) {
                    throw new ApplicationError_1.ApplicationError(activityMessages.errors.activityNotFound, 404);
                }
                // Hard delete the activity
                await index_1.prismaService.prisma.activity.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, activityMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else if (error.code === "P2003" || error.code === "P2014") {
                    // Prisma foreign key constraint error
                    error_interceptor_1.ErrorInterceptor.send(res, {
                        en: "Cannot delete this activity as it is related to other records",
                        ar: "لا يمكن حذف هذا النشاط لأنه مرتبط بسجلات أخرى",
                    }, 400, undefined, error);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, activityMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ActivitiesController = ActivitiesController;
exports.ActivitiesController = ActivitiesController = __decorate([
    (0, tsyringe_1.injectable)()
], ActivitiesController);
//# sourceMappingURL=activities.controller.js.map