"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const client_1 = require("@prisma/client");
const leadMessages = {
    created: {
        en: "Lead created successfully",
        ar: "تم إنشاء العميل المحتمل بنجاح",
    },
    updated: {
        en: "Lead updated successfully",
        ar: "تم تحديث العميل المحتمل بنجاح",
    },
    deleted: {
        en: "Lead deleted successfully",
        ar: "تم حذف العميل المحتمل بنجاح",
    },
    retrieved: {
        en: "Leads retrieved successfully",
        ar: "تم استرجاع العملاء المحتملين بنجاح",
    },
    statusUpdated: {
        en: "Lead status updated successfully",
        ar: "تم تحديث حالة العميل المحتمل بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create lead",
            ar: "فشل في إنشاء العميل المحتمل",
        },
        updateFailed: {
            en: "Failed to update lead",
            ar: "فشل في تحديث العميل المحتمل",
        },
        deleteFailed: {
            en: "Failed to delete lead",
            ar: "فشل في حذف العميل المحتمل",
        },
        retrieveFailed: {
            en: "Failed to retrieve leads",
            ar: "فشل في استرجاع العملاء المحتملين",
        },
        leadNotFound: {
            en: "Lead not found",
            ar: "العميل المحتمل غير موجود",
        },
        emailAlreadyExists: {
            en: "A lead with this email already exists",
            ar: "يوجد عميل محتمل بهذا البريد الإلكتروني بالفعل",
        },
        phoneAlreadyExists: {
            en: "A lead with this phone number already exists",
            ar: "يوجد عميل محتمل بهذا الرقم بالفعل",
        },
        leadSourceNotFound: {
            en: "Lead source not found",
            ar: "مصدر العميل المحتمل غير موجود",
        },
    },
};
let LeadsController = class LeadsController {
    constructor() {
        // Check if email already exists for different lead
        this.checkEmailExists = async (email, excludeId) => {
            const existingLead = await index_1.prismaService.prisma.lead.findFirst({
                where: Object.assign({ clientEmail: email, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingLead;
        };
        // Check if phone already exists for different lead
        this.checkPhoneExists = async (phone, excludeId) => {
            const existingLead = await index_1.prismaService.prisma.lead.findFirst({
                where: Object.assign({ clientPhone: phone, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingLead;
        };
        // Check if lead source exists
        this.checkLeadSourceExists = async (leadSourceId) => {
            const leadSource = await index_1.prismaService.prisma.leadSource.findFirst({
                where: {
                    id: leadSourceId,
                    isActive: true,
                },
            });
            return !!leadSource;
        };
        this.createLead = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if email already exists
                const emailExists = await this.checkEmailExists(data.clientEmail);
                if (emailExists) {
                    throw new ApplicationError_1.ApplicationError(leadMessages.errors.emailAlreadyExists, 400);
                }
                // Check if phone already exists
                const phoneExists = await this.checkPhoneExists(data.clientPhone);
                if (phoneExists) {
                    throw new ApplicationError_1.ApplicationError(leadMessages.errors.phoneAlreadyExists, 400);
                }
                // Check if lead source exists
                if (data.leadSourceId) {
                    const leadSourceExists = await this.checkLeadSourceExists(data.leadSourceId);
                    if (!leadSourceExists) {
                        throw new ApplicationError_1.ApplicationError(leadMessages.errors.leadSourceNotFound, 404);
                    }
                }
                // Create lead
                const lead = await index_1.prismaService.prisma.lead.create({
                    data: {
                        leadName: data.leadName,
                        clientName: data.clientName,
                        clientPhone: data.clientPhone,
                        clientEmail: data.clientEmail,
                        leadSourceId: data.leadSourceId,
                        priority: data.priority,
                        status: data.status || client_1.LeadStatus.NEW,
                        interest: data.interest,
                        age: data.age,
                        numberOfStudents: data.numberOfStudents,
                        followupReminder: data.followupReminder,
                        isConverted: data.isConverted || false,
                    },
                    include: {
                        leadSource: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, lead, leadMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getLeads = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { priority, status, search, page, limit, sortBy, sortOrder, leadSourceId, isConverted, } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                if (priority)
                    where.priority = priority;
                if (status)
                    where.status = status;
                if (leadSourceId)
                    where.leadSourceId = leadSourceId;
                // Handle isConverted filter if provided
                if (isConverted !== undefined) {
                    where.isConverted = isConverted === "true";
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { leadName: { contains: searchString, mode: "insensitive" } },
                        { clientName: { contains: searchString, mode: "insensitive" } },
                        { clientEmail: { contains: searchString, mode: "insensitive" } },
                        { clientPhone: { contains: searchString, mode: "insensitive" } },
                        { interest: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Build sorting - using any to avoid TypeScript issues
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.lead.count({ where });
                // Fetch paginated leads
                const leads = await index_1.prismaService.prisma.lead.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        leadSource: true,
                    },
                });
                // Format response with pagination
                const response = {
                    items: leads,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    // Add summary statistics
                    summary: {
                        totalActive: total,
                        byPriority: await this.getLeadCountByPriority(),
                        byStatus: await this.getLeadCountByStatus(),
                        byConversion: await this.getLeadCountByConversion(),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, leadMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, leadMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getLeadCountByPriority = async () => {
            const counts = await index_1.prismaService.prisma.lead.groupBy({
                by: ["priority"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.priority] = item._count;
                return acc;
            }, {});
        };
        this.getLeadCountByStatus = async () => {
            const counts = await index_1.prismaService.prisma.lead.groupBy({
                by: ["status"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.status] = item._count;
                return acc;
            }, {});
        };
        this.getLeadCountByConversion = async () => {
            const counts = await index_1.prismaService.prisma.lead.groupBy({
                by: ["isConverted"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.isConverted ? "converted" : "notConverted"] = item._count;
                return acc;
            }, { converted: 0, notConverted: 0 });
        };
        this.getLeadById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get lead by id
                const lead = await index_1.prismaService.prisma.lead.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        leadSource: true,
                    },
                });
                if (!lead) {
                    throw new ApplicationError_1.ApplicationError(leadMessages.errors.leadNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, lead, leadMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateLead = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing lead
                const existingLead = await index_1.prismaService.prisma.lead.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingLead) {
                    throw new ApplicationError_1.ApplicationError(leadMessages.errors.leadNotFound, 404);
                }
                // Check if email already exists (if email is being updated)
                if (data.clientEmail && data.clientEmail !== existingLead.clientEmail) {
                    const emailExists = await this.checkEmailExists(data.clientEmail, id);
                    if (emailExists) {
                        throw new ApplicationError_1.ApplicationError(leadMessages.errors.emailAlreadyExists, 400);
                    }
                }
                // Check if phone already exists (if phone is being updated)
                if (data.clientPhone && data.clientPhone !== existingLead.clientPhone) {
                    const phoneExists = await this.checkPhoneExists(data.clientPhone, id);
                    if (phoneExists) {
                        throw new ApplicationError_1.ApplicationError(leadMessages.errors.phoneAlreadyExists, 400);
                    }
                }
                // Check if lead source exists (if being updated)
                if (data.leadSourceId) {
                    const leadSourceExists = await this.checkLeadSourceExists(data.leadSourceId);
                    if (!leadSourceExists) {
                        throw new ApplicationError_1.ApplicationError(leadMessages.errors.leadSourceNotFound, 404);
                    }
                }
                // Update lead
                const updatedLead = await index_1.prismaService.prisma.lead.update({
                    where: { id },
                    data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (data.leadName !== undefined && { leadName: data.leadName })), (data.clientName !== undefined && { clientName: data.clientName })), (data.clientPhone !== undefined && {
                        clientPhone: data.clientPhone,
                    })), (data.clientEmail !== undefined && {
                        clientEmail: data.clientEmail,
                    })), (data.leadSourceId !== undefined && {
                        leadSourceId: data.leadSourceId,
                    })), (data.priority !== undefined && { priority: data.priority })), (data.status !== undefined && { status: data.status })), (data.interest !== undefined && { interest: data.interest })), (data.age !== undefined && { age: data.age })), (data.numberOfStudents !== undefined && {
                        numberOfStudents: data.numberOfStudents,
                    })), (data.followupReminder !== undefined && {
                        followupReminder: data.followupReminder,
                    })), (data.isConverted !== undefined && {
                        isConverted: data.isConverted,
                    })),
                    include: {
                        leadSource: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedLead, leadMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteLead = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find lead to ensure it exists
                const lead = await index_1.prismaService.prisma.lead.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!lead) {
                    throw new ApplicationError_1.ApplicationError(leadMessages.errors.leadNotFound, 404);
                }
                // Soft delete by setting isActive to false
                await index_1.prismaService.prisma.lead.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, leadMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.updateLeadStatus = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const { status } = req.body;
            try {
                // Find existing lead
                const existingLead = await index_1.prismaService.prisma.lead.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingLead) {
                    throw new ApplicationError_1.ApplicationError(leadMessages.errors.leadNotFound, 404);
                }
                // Update only the status
                const updatedLead = await index_1.prismaService.prisma.lead.update({
                    where: { id },
                    data: { status },
                    include: {
                        leadSource: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedLead, leadMessages.statusUpdated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, leadMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.LeadsController = LeadsController;
exports.LeadsController = LeadsController = __decorate([
    (0, tsyringe_1.injectable)()
], LeadsController);
//# sourceMappingURL=leads.controller.js.map