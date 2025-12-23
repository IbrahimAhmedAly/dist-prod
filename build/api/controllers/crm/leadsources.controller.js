"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadSourcesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const leadSourceMessages = {
    created: {
        en: "Lead source created successfully",
        ar: "تم إنشاء مصدر العميل المحتمل بنجاح",
    },
    updated: {
        en: "Lead source updated successfully",
        ar: "تم تحديث مصدر العميل المحتمل بنجاح",
    },
    deleted: {
        en: "Lead source deleted successfully",
        ar: "تم حذف مصدر العميل المحتمل بنجاح",
    },
    retrieved: {
        en: "Lead sources retrieved successfully",
        ar: "تم استرجاع مصادر العملاء المحتملين بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create lead source",
            ar: "فشل في إنشاء مصدر العميل المحتمل",
        },
        updateFailed: {
            en: "Failed to update lead source",
            ar: "فشل في تحديث مصدر العميل المحتمل",
        },
        deleteFailed: {
            en: "Failed to delete lead source",
            ar: "فشل في حذف مصدر العميل المحتمل",
        },
        retrieveFailed: {
            en: "Failed to retrieve lead sources",
            ar: "فشل في استرجاع مصادر العملاء المحتملين",
        },
        leadSourceNotFound: {
            en: "Lead source not found",
            ar: "مصدر العميل المحتمل غير موجود",
        },
        hasRelatedRecords: {
            en: "Cannot delete this lead source as it is related to other records",
            ar: "لا يمكن حذف مصدر العميل المحتمل لأنه مرتبط بسجلات أخرى",
        },
    },
};
let LeadSourcesController = class LeadSourcesController {
    constructor() {
        this.createLeadSource = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Create lead source
                const leadSource = await index_1.prismaService.prisma.leadSource.create({
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, leadSource, leadSourceMessages.created);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, leadSourceMessages.errors.createFailed, 500, undefined, error);
            }
        };
        this.getLeadSources = async (req, res) => {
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
                const total = await index_1.prismaService.prisma.leadSource.count({ where });
                // Fetch paginated lead sources
                const leadSources = await index_1.prismaService.prisma.leadSource.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                });
                // Format response with pagination
                const response = {
                    items: leadSources,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, leadSourceMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, leadSourceMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getLeadSourceById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get lead source by id
                const leadSource = await index_1.prismaService.prisma.leadSource.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!leadSource) {
                    throw new ApplicationError_1.ApplicationError(leadSourceMessages.errors.leadSourceNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, leadSource, leadSourceMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadSourceMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateLeadSource = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing lead source
                const existingLeadSource = await index_1.prismaService.prisma.leadSource.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingLeadSource) {
                    throw new ApplicationError_1.ApplicationError(leadSourceMessages.errors.leadSourceNotFound, 404);
                }
                // Build update data
                const updateData = {};
                if (data.nameEn !== undefined)
                    updateData.nameEn = data.nameEn;
                if (data.nameAr !== undefined)
                    updateData.nameAr = data.nameAr;
                // Update lead source
                const updatedLeadSource = await index_1.prismaService.prisma.leadSource.update({
                    where: { id },
                    data: updateData,
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedLeadSource, leadSourceMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadSourceMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteLeadSource = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find lead source to ensure it exists
                const leadSource = await index_1.prismaService.prisma.leadSource.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!leadSource) {
                    throw new ApplicationError_1.ApplicationError(leadSourceMessages.errors.leadSourceNotFound, 404);
                }
                // Update lead source to mark as inactive
                await index_1.prismaService.prisma.leadSource.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, leadSourceMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else if (error.code === "P2003" || error.code === "P2014") {
                    // Prisma foreign key constraint error
                    error_interceptor_1.ErrorInterceptor.send(res, leadSourceMessages.errors.hasRelatedRecords, 400, undefined, error);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadSourceMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.LeadSourcesController = LeadSourcesController;
exports.LeadSourcesController = LeadSourcesController = __decorate([
    (0, tsyringe_1.injectable)()
], LeadSourcesController);
//# sourceMappingURL=leadsources.controller.js.map