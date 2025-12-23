"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CampaignsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const campaignMessages = {
    created: {
        en: "Campaign created successfully",
        ar: "تم إنشاء الحملة بنجاح",
    },
    updated: {
        en: "Campaign updated successfully",
        ar: "تم تحديث الحملة بنجاح",
    },
    deleted: {
        en: "Campaign deleted successfully",
        ar: "تم حذف الحملة بنجاح",
    },
    retrieved: {
        en: "Campaigns retrieved successfully",
        ar: "تم استرجاع الحملات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create campaign",
            ar: "فشل في إنشاء الحملة",
        },
        updateFailed: {
            en: "Failed to update campaign",
            ar: "فشل في تحديث الحملة",
        },
        deleteFailed: {
            en: "Failed to delete campaign",
            ar: "فشل في حذف الحملة",
        },
        retrieveFailed: {
            en: "Failed to retrieve campaigns",
            ar: "فشل في استرجاع الحملات",
        },
        campaignNotFound: {
            en: "Campaign not found",
            ar: "الحملة غير موجودة",
        },
        campaignNameAlreadyExists: {
            en: "A campaign with this name already exists",
            ar: "توجد حملة بهذا الاسم بالفعل",
        },
        invalidDateRange: {
            en: "End date must be after start date",
            ar: "يجب أن يكون تاريخ النهاية بعد تاريخ البداية",
        },
        hasRelatedRecords: {
            en: "Cannot delete this campaign as it is related to other records",
            ar: "لا يمكن حذف هذه الحملة لأنها مرتبطة بسجلات أخرى",
        },
    },
};
let CampaignsController = class CampaignsController {
    constructor() {
        // Check if campaign name already exists
        this.checkCampaignNameExists = async (campaignName, excludeId) => {
            const existingCampaign = await index_1.prismaService.prisma.campaign.findFirst({
                where: Object.assign({ campaignName: campaignName, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingCampaign;
        };
        this.createCampaign = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if campaign name already exists
                const nameExists = await this.checkCampaignNameExists(data.campaignName);
                if (nameExists) {
                    throw new ApplicationError_1.ApplicationError(campaignMessages.errors.campaignNameAlreadyExists, 400);
                }
                // Validate date range
                const startDate = new Date(data.startDate);
                const endDate = new Date(data.endDate);
                if (endDate < startDate) {
                    throw new ApplicationError_1.ApplicationError(campaignMessages.errors.invalidDateRange, 400);
                }
                // Create campaign
                const campaign = await index_1.prismaService.prisma.campaign.create({
                    data: {
                        campaignName: data.campaignName,
                        campaignGroup: data.campaignGroup,
                        topic: data.topic,
                        startDate: startDate,
                        endDate: endDate,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, campaign, campaignMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, campaignMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getCampaigns = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, campaignGroup, topic, page, limit, sortBy, sortOrder, dateFrom, dateTo, status, } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                if (campaignGroup)
                    where.campaignGroup = campaignGroup;
                if (topic)
                    where.topic = topic;
                // Date range filter
                if (dateFrom || dateTo) {
                    where.startDate = {};
                    if (dateFrom)
                        where.startDate.gte = new Date(dateFrom);
                    if (dateTo)
                        where.startDate.lte = new Date(dateTo);
                }
                // Status filter (active/completed based on end date)
                if (status) {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    if (status === "active") {
                        where.endDate = { gte: today };
                    }
                    else if (status === "completed") {
                        where.endDate = { lt: today };
                    }
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { campaignName: { contains: searchString, mode: "insensitive" } },
                        { campaignGroup: { contains: searchString, mode: "insensitive" } },
                        { topic: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Build sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.campaign.count({ where });
                // Fetch paginated campaigns
                const campaigns = await index_1.prismaService.prisma.campaign.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                });
                // Add computed status to each campaign
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const campaignsWithStatus = campaigns.map((campaign) => (Object.assign(Object.assign({}, campaign), { computedStatus: campaign.endDate >= today ? "active" : "completed", daysRemaining: campaign.endDate >= today
                        ? Math.ceil((campaign.endDate.getTime() - today.getTime()) /
                            (1000 * 60 * 60 * 24))
                        : 0 })));
                // Calculate summary statistics
                const [groupStats, topicStats, statusStats] = await Promise.all([
                    this.getCampaignCountByGroup(),
                    this.getCampaignCountByTopic(),
                    this.getCampaignCountByStatus(),
                ]);
                // Format response with pagination
                const response = {
                    items: campaignsWithStatus,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    summary: {
                        totalActive: total,
                        byGroup: groupStats,
                        byTopic: topicStats,
                        byStatus: statusStats,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, campaignMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, campaignMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getCampaignCountByGroup = async () => {
            const counts = await index_1.prismaService.prisma.campaign.groupBy({
                by: ["campaignGroup"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.campaignGroup] = item._count;
                return acc;
            }, {});
        };
        this.getCampaignCountByTopic = async () => {
            const counts = await index_1.prismaService.prisma.campaign.groupBy({
                by: ["topic"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.topic] = item._count;
                return acc;
            }, {});
        };
        this.getCampaignCountByStatus = async () => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const [active, completed] = await Promise.all([
                index_1.prismaService.prisma.campaign.count({
                    where: {
                        isActive: true,
                        endDate: { gte: today },
                    },
                }),
                index_1.prismaService.prisma.campaign.count({
                    where: {
                        isActive: true,
                        endDate: { lt: today },
                    },
                }),
            ]);
            return { active, completed };
        };
        this.getCampaignById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get campaign by id
                const campaign = await index_1.prismaService.prisma.campaign.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!campaign) {
                    throw new ApplicationError_1.ApplicationError(campaignMessages.errors.campaignNotFound, 404);
                }
                // Add computed status
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const campaignWithStatus = Object.assign(Object.assign({}, campaign), { computedStatus: campaign.endDate >= today ? "active" : "completed", daysRemaining: campaign.endDate >= today
                        ? Math.ceil((campaign.endDate.getTime() - today.getTime()) /
                            (1000 * 60 * 60 * 24))
                        : 0 });
                success_interceptor_1.SuccessInterceptor.send(res, campaignWithStatus, campaignMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, campaignMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateCampaign = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing campaign
                const existingCampaign = await index_1.prismaService.prisma.campaign.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingCampaign) {
                    throw new ApplicationError_1.ApplicationError(campaignMessages.errors.campaignNotFound, 404);
                }
                // Check if campaign name already exists (if being updated)
                if (data.campaignName &&
                    data.campaignName !== existingCampaign.campaignName) {
                    const nameExists = await this.checkCampaignNameExists(data.campaignName, id);
                    if (nameExists) {
                        throw new ApplicationError_1.ApplicationError(campaignMessages.errors.campaignNameAlreadyExists, 400);
                    }
                }
                // Validate date range (if dates are being updated)
                const startDate = data.startDate
                    ? new Date(data.startDate)
                    : existingCampaign.startDate;
                const endDate = data.endDate
                    ? new Date(data.endDate)
                    : existingCampaign.endDate;
                if (endDate < startDate) {
                    throw new ApplicationError_1.ApplicationError(campaignMessages.errors.invalidDateRange, 400);
                }
                // Build update data
                const updateData = {};
                if (data.campaignName)
                    updateData.campaignName = data.campaignName;
                if (data.campaignGroup)
                    updateData.campaignGroup = data.campaignGroup;
                if (data.topic)
                    updateData.topic = data.topic;
                if (data.startDate)
                    updateData.startDate = new Date(data.startDate);
                if (data.endDate)
                    updateData.endDate = new Date(data.endDate);
                // Update campaign
                const updatedCampaign = await index_1.prismaService.prisma.campaign.update({
                    where: { id },
                    data: updateData,
                });
                // Add computed status
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const campaignWithStatus = Object.assign(Object.assign({}, updatedCampaign), { computedStatus: updatedCampaign.endDate >= today ? "active" : "completed", daysRemaining: updatedCampaign.endDate >= today
                        ? Math.ceil((updatedCampaign.endDate.getTime() - today.getTime()) /
                            (1000 * 60 * 60 * 24))
                        : 0 });
                success_interceptor_1.SuccessInterceptor.send(res, campaignWithStatus, campaignMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, campaignMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteCampaign = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find campaign to ensure it exists
                const campaign = await index_1.prismaService.prisma.campaign.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!campaign) {
                    throw new ApplicationError_1.ApplicationError(campaignMessages.errors.campaignNotFound, 404);
                }
                // Hard delete the campaign
                await index_1.prismaService.prisma.campaign.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, campaignMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else if (error.code === "P2003" || error.code === "P2014") {
                    // Prisma foreign key constraint error
                    error_interceptor_1.ErrorInterceptor.send(res, campaignMessages.errors.hasRelatedRecords, 400, undefined, error);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, campaignMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.CampaignsController = CampaignsController;
exports.CampaignsController = CampaignsController = __decorate([
    (0, tsyringe_1.injectable)()
], CampaignsController);
//# sourceMappingURL=campaigns.controller.js.map