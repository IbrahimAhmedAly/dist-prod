"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const complaintMessages = {
    created: {
        en: "Complaint created successfully",
        ar: "تم إنشاء الشكوى بنجاح",
    },
    updated: {
        en: "Complaint updated successfully",
        ar: "تم تحديث الشكوى بنجاح",
    },
    deleted: {
        en: "Complaint deleted successfully",
        ar: "تم حذف الشكوى بنجاح",
    },
    retrieved: {
        en: "Complaints retrieved successfully",
        ar: "تم استرجاع الشكاوى بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create complaint",
            ar: "فشل في إنشاء الشكوى",
        },
        updateFailed: {
            en: "Failed to update complaint",
            ar: "فشل في تحديث الشكوى",
        },
        deleteFailed: {
            en: "Failed to delete complaint",
            ar: "فشل في حذف الشكوى",
        },
        retrieveFailed: {
            en: "Failed to retrieve complaints",
            ar: "فشل في استرجاع الشكاوى",
        },
        complaintNotFound: {
            en: "Complaint not found",
            ar: "الشكوى غير موجودة",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
    },
};
let ComplaintsController = class ComplaintsController {
    constructor() {
        // Create complaint
        this.createComplaint = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Verify employee exists
                const employee = await index_1.prismaService.prisma.employee.findFirst({
                    where: {
                        id: data.employeeId,
                        isActive: true,
                    },
                });
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(complaintMessages.errors.employeeNotFound, 404);
                }
                // Create complaint with attachments
                const complaint = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Create the complaint
                    const newComplaint = await tx.complaint.create({
                        data: {
                            title: data.title,
                            description: data.description,
                            complaintDate: new Date(data.complaintDate),
                            priority: data.priority || "MEDIUM",
                            status: data.status || "OPEN",
                            employeeId: data.employeeId,
                        },
                    });
                    // Add attachments if provided
                    if (data.attachments && data.attachments.length > 0) {
                        await tx.complaintAttachment.createMany({
                            data: data.attachments.map((attachment) => ({
                                complaintId: newComplaint.id,
                                fileKey: attachment.fileKey,
                            })),
                        });
                    }
                    return newComplaint;
                });
                // Fetch the complete complaint with employee and attachments
                const completeComplaint = await index_1.prismaService.prisma.complaint.findUnique({
                    where: { id: complaint.id },
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        attachments: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, completeComplaint, complaintMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, complaintMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get complaints (matches your table structure)
        this.getComplaints = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, status, priority, employeeId, page, limit, sortBy, sortOrder, dateFrom, dateTo, } = req.query;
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
                if (priority)
                    where.priority = priority;
                if (employeeId)
                    where.employeeId = employeeId;
                // Date range filter
                if (dateFrom || dateTo) {
                    where.complaintDate = {};
                    if (dateFrom)
                        where.complaintDate.gte = new Date(dateFrom);
                    if (dateTo)
                        where.complaintDate.lte = new Date(dateTo);
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { title: { contains: searchString, mode: "insensitive" } },
                        { description: { contains: searchString, mode: "insensitive" } },
                        {
                            employee: { name: { contains: searchString, mode: "insensitive" } },
                        },
                    ];
                }
                // Sorting
                const sortField = sortBy || "complaintDate";
                const sortDirection = sortOrder || "desc";
                const orderBy = { [sortField]: sortDirection };
                // Get total count
                const total = await index_1.prismaService.prisma.complaint.count({ where });
                // Fetch complaints with employee and attachments
                const complaints = await index_1.prismaService.prisma.complaint.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        attachments: {
                            select: { id: true, fileKey: true },
                        },
                    },
                });
                // Format data to match your UI structure
                const formattedComplaints = complaints.map((complaint) => {
                    var _a, _b;
                    return ({
                        id: complaint.id,
                        title: complaint.title,
                        employee: ((_a = complaint.employee) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                        employeeId: ((_b = complaint.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "N/A",
                        complaintDate: complaint.complaintDate.toLocaleDateString("en-GB"), // 24/10/2024 format
                        description: complaint.description,
                        attachments: complaint.attachments.length,
                        priority: complaint.priority,
                        status: complaint.status,
                        createdAt: complaint.createdAt,
                        updatedAt: complaint.updatedAt,
                        // Include full attachment details for modal view
                        attachmentFiles: complaint.attachments, // Contains fileKey only
                    });
                });
                // Get summary statistics
                const [statusStats, priorityStats] = await Promise.all([
                    this.getComplaintStatusStats(),
                    this.getComplaintPriorityStats(),
                ]);
                const response = {
                    items: formattedComplaints,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    summary: {
                        totalComplaints: total,
                        byStatus: statusStats,
                        byPriority: priorityStats,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, complaintMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, complaintMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getComplaintStatusStats = async () => {
            const counts = await index_1.prismaService.prisma.complaint.groupBy({
                by: ["status"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.status] = item._count;
                return acc;
            }, {});
        };
        this.getComplaintPriorityStats = async () => {
            const counts = await index_1.prismaService.prisma.complaint.groupBy({
                by: ["priority"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.priority] = item._count;
                return acc;
            }, {});
        };
        // Get single complaint
        this.getComplaintById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const complaint = await index_1.prismaService.prisma.complaint.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        attachments: true,
                    },
                });
                if (!complaint) {
                    throw new ApplicationError_1.ApplicationError(complaintMessages.errors.complaintNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, complaint, complaintMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, complaintMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update complaint
        this.updateComplaint = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing complaint
                const existingComplaint = await index_1.prismaService.prisma.complaint.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingComplaint) {
                    throw new ApplicationError_1.ApplicationError(complaintMessages.errors.complaintNotFound, 404);
                }
                // Verify employee exists if being updated
                if (data.employeeId && data.employeeId !== existingComplaint.employeeId) {
                    const employee = await index_1.prismaService.prisma.employee.findFirst({
                        where: {
                            id: data.employeeId,
                            isActive: true,
                        },
                    });
                    if (!employee) {
                        throw new ApplicationError_1.ApplicationError(complaintMessages.errors.employeeNotFound, 404);
                    }
                }
                // Build update data
                const updateData = {};
                if (data.title)
                    updateData.title = data.title;
                if (data.description)
                    updateData.description = data.description;
                if (data.complaintDate)
                    updateData.complaintDate = new Date(data.complaintDate);
                if (data.priority)
                    updateData.priority = data.priority;
                if (data.status)
                    updateData.status = data.status;
                if (data.employeeId)
                    updateData.employeeId = data.employeeId;
                // Update complaint in transaction
                const updatedComplaint = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Update the complaint
                    const complaint = await tx.complaint.update({
                        where: { id },
                        data: updateData,
                    });
                    // Handle attachments update if provided
                    if (data.attachments !== undefined) {
                        // Delete existing attachments
                        await tx.complaintAttachment.deleteMany({
                            where: { complaintId: id },
                        });
                        // Add new attachments
                        if (data.attachments.length > 0) {
                            await tx.complaintAttachment.createMany({
                                data: data.attachments.map((attachment) => ({
                                    complaintId: id,
                                    fileKey: attachment.fileKey,
                                })),
                            });
                        }
                    }
                    return complaint;
                });
                // Fetch updated complaint with relations
                const completeComplaint = await index_1.prismaService.prisma.complaint.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            select: { id: true, employeeId: true, name: true, email: true },
                        },
                        attachments: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, completeComplaint, complaintMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, complaintMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete complaint
        this.deleteComplaint = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find complaint to ensure it exists
                const complaint = await index_1.prismaService.prisma.complaint.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!complaint) {
                    throw new ApplicationError_1.ApplicationError(complaintMessages.errors.complaintNotFound, 404);
                }
                // Soft delete (set isActive to false)
                await index_1.prismaService.prisma.complaint.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, complaintMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, complaintMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ComplaintsController = ComplaintsController;
exports.ComplaintsController = ComplaintsController = __decorate([
    (0, tsyringe_1.injectable)()
], ComplaintsController);
//# sourceMappingURL=complaint.controller.js.map