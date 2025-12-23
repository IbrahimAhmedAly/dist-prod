"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailCampaignsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const emailMessages = {
    created: {
        en: "Email campaign created successfully",
        ar: "تم إنشاء حملة البريد الإلكتروني بنجاح",
    },
    updated: {
        en: "Email campaign updated successfully",
        ar: "تم تحديث حملة البريد الإلكتروني بنجاح",
    },
    deleted: {
        en: "Email campaign deleted successfully",
        ar: "تم حذف حملة البريد الإلكتروني بنجاح",
    },
    retrieved: {
        en: "Email campaigns retrieved successfully",
        ar: "تم استرجاع حملات البريد الإلكتروني بنجاح",
    },
    sent: {
        en: "Email campaign sent successfully",
        ar: "تم إرسال حملة البريد الإلكتروني بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create email campaign",
            ar: "فشل في إنشاء حملة البريد الإلكتروني",
        },
        updateFailed: {
            en: "Failed to update email campaign",
            ar: "فشل في تحديث حملة البريد الإلكتروني",
        },
        deleteFailed: {
            en: "Failed to delete email campaign",
            ar: "فشل في حذف حملة البريد الإلكتروني",
        },
        retrieveFailed: {
            en: "Failed to retrieve email campaigns",
            ar: "فشل في استرجاع حملات البريد الإلكتروني",
        },
        campaignNotFound: {
            en: "Email campaign not found",
            ar: "حملة البريد الإلكتروني غير موجودة",
        },
        invalidEmployees: {
            en: "No valid employees selected",
            ar: "لم يتم اختيار موظفين صالحين",
        },
        sendFailed: {
            en: "Failed to send email campaign",
            ar: "فشل في إرسال حملة البريد الإلكتروني",
        },
    },
};
let EmailCampaignsController = class EmailCampaignsController {
    constructor() {
        // Create email campaign
        this.createEmailCampaign = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate employees exist
                if (!data.employeeIds || data.employeeIds.length === 0) {
                    throw new ApplicationError_1.ApplicationError(emailMessages.errors.invalidEmployees, 400);
                }
                // Create email campaign with recipients
                const emailCampaign = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Create the campaign
                    const campaign = await tx.emailCampaign.create({
                        data: {
                            subject: data.subject,
                            launchedDate: new Date(data.launchedDate),
                            recipients: data.employeeIds.length,
                        },
                    });
                    // Add employee recipients
                    await tx.emailRecipient.createMany({
                        data: data.employeeIds.map((employeeId) => ({
                            emailCampaignId: campaign.id,
                            employeeId: employeeId,
                        })),
                    });
                    return campaign;
                });
                // Fetch the complete campaign with recipients
                const completeEmailCampaign = await index_1.prismaService.prisma.emailCampaign.findUnique({
                    where: { id: emailCampaign.id },
                    include: {
                        emailRecipients: {
                            include: {
                                employee: {
                                    select: { id: true, name: true, email: true },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, completeEmailCampaign, emailMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, emailMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get email campaigns (matches your table structure)
        this.getEmailCampaigns = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, status, page, limit, sortBy, sortOrder, dateFrom, dateTo } = req.query;
            try {
                // Parse pagination
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filters
                const where = {
                    isActive: true,
                };
                if (status)
                    where.status = status;
                // Date range filter
                if (dateFrom || dateTo) {
                    where.launchedDate = {};
                    if (dateFrom)
                        where.launchedDate.gte = new Date(dateFrom);
                    if (dateTo)
                        where.launchedDate.lte = new Date(dateTo);
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.subject = { contains: searchString, mode: "insensitive" };
                }
                // Sorting
                const sortField = sortBy || "launchedDate";
                const sortDirection = sortOrder || "desc";
                const orderBy = { [sortField]: sortDirection };
                // Get total count
                const total = await index_1.prismaService.prisma.emailCampaign.count({ where });
                // Fetch campaigns with recipient info
                const emailCampaigns = await index_1.prismaService.prisma.emailCampaign.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        emailRecipients: {
                            include: {
                                employee: {
                                    select: { id: true, name: true, email: true },
                                },
                            },
                        },
                    },
                });
                // Format data to match your UI structure
                const formattedCampaigns = emailCampaigns.map((campaign) => {
                    var _a, _b;
                    // Calculate percentages
                    const deliveredPercentage = campaign.recipients > 0
                        ? Math.round((campaign.delivered / campaign.recipients) * 100)
                        : 0;
                    const openedPercentage = campaign.delivered > 0
                        ? Math.round((campaign.opened / campaign.delivered) * 100)
                        : 0;
                    const clickedResult = campaign.clicked > 0
                        ? `${Math.round((campaign.clicked / campaign.delivered) * 100)}%`
                        : "No Links";
                    // Get sent by (first employee name as example)
                    const sentBy = ((_b = (_a = campaign.emailRecipients[0]) === null || _a === void 0 ? void 0 : _a.employee) === null || _b === void 0 ? void 0 : _b.name) || "Unknown";
                    return {
                        id: campaign.id,
                        launched: campaign.launchedDate.toLocaleDateString("en-GB"), // 24/10/2024 format
                        subject: campaign.subject,
                        sentBy: sentBy,
                        status: campaign.status,
                        recipients: campaign.recipients,
                        delivered: `${deliveredPercentage}%`,
                        opened: `${openedPercentage}%`,
                        clicked: clickedResult,
                        createdAt: campaign.createdAt,
                        updatedAt: campaign.updatedAt,
                    };
                });
                const response = {
                    items: formattedCampaigns,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, emailMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, emailMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Get single email campaign
        this.getEmailCampaignById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const emailCampaign = await index_1.prismaService.prisma.emailCampaign.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        emailRecipients: {
                            include: {
                                employee: {
                                    select: { id: true, name: true, email: true },
                                },
                            },
                        },
                    },
                });
                if (!emailCampaign) {
                    throw new ApplicationError_1.ApplicationError(emailMessages.errors.campaignNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, emailCampaign, emailMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, emailMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update email campaign
        this.updateEmailCampaign = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing campaign
                const existingCampaign = await index_1.prismaService.prisma.emailCampaign.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingCampaign) {
                    throw new ApplicationError_1.ApplicationError(emailMessages.errors.campaignNotFound, 404);
                }
                // Build update data
                const updateData = {};
                if (data.subject)
                    updateData.subject = data.subject;
                if (data.launchedDate)
                    updateData.launchedDate = new Date(data.launchedDate);
                // Update campaign
                const updatedCampaign = await index_1.prismaService.prisma.emailCampaign.update({
                    where: { id },
                    data: updateData,
                    include: {
                        emailRecipients: {
                            include: {
                                employee: {
                                    select: { id: true, name: true, email: true },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedCampaign, emailMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, emailMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete email campaign
        this.deleteEmailCampaign = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find campaign to ensure it exists
                const campaign = await index_1.prismaService.prisma.emailCampaign.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!campaign) {
                    throw new ApplicationError_1.ApplicationError(emailMessages.errors.campaignNotFound, 404);
                }
                // Soft delete (set isActive to false)
                await index_1.prismaService.prisma.emailCampaign.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, emailMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, emailMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        // Update campaign analytics (would be called by email service webhooks)
        this.updateCampaignAnalytics = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const { employeeId, action } = req.body; // action: 'delivered', 'opened', 'clicked'
            try {
                await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Update recipient status
                    const updateData = {};
                    if (action === "delivered") {
                        updateData.isDelivered = true;
                        updateData.deliveredAt = new Date();
                    }
                    else if (action === "opened") {
                        updateData.isOpened = true;
                        updateData.openedAt = new Date();
                    }
                    else if (action === "clicked") {
                        updateData.isClicked = true;
                        updateData.clickedAt = new Date();
                    }
                    await tx.emailRecipient.update({
                        where: {
                            emailCampaignId_employeeId: {
                                emailCampaignId: id,
                                employeeId: employeeId,
                            },
                        },
                        data: updateData,
                    });
                    // Update campaign counters
                    const campaign = await tx.emailCampaign.findUnique({
                        where: { id },
                        include: {
                            emailRecipients: true,
                        },
                    });
                    if (campaign) {
                        const delivered = campaign.emailRecipients.filter((r) => r.isDelivered).length;
                        const opened = campaign.emailRecipients.filter((r) => r.isOpened).length;
                        const clicked = campaign.emailRecipients.filter((r) => r.isClicked).length;
                        await tx.emailCampaign.update({
                            where: { id },
                            data: {
                                delivered,
                                opened,
                                clicked,
                                status: delivered > 0 ? "SENT" : "IN_QUEUE",
                            },
                        });
                    }
                });
                success_interceptor_1.SuccessInterceptor.send(res, { success: true }, emailMessages.updated);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, emailMessages.errors.updateFailed, 500, undefined, error);
            }
        };
    }
};
exports.EmailCampaignsController = EmailCampaignsController;
exports.EmailCampaignsController = EmailCampaignsController = __decorate([
    (0, tsyringe_1.injectable)()
], EmailCampaignsController);
//# sourceMappingURL=email-campaigns.controller.js.map