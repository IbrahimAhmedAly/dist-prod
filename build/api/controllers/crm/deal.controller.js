"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const client_1 = require("@prisma/client");
const dealMessages = {
    created: {
        en: "Deal created successfully",
        ar: "تم إنشاء الصفقة بنجاح",
    },
    updated: {
        en: "Deal updated successfully",
        ar: "تم تحديث الصفقة بنجاح",
    },
    deleted: {
        en: "Deal deleted successfully",
        ar: "تم حذف الصفقة بنجاح",
    },
    retrieved: {
        en: "Deals retrieved successfully",
        ar: "تم استرجاع الصفقات بنجاح",
    },
    statusUpdated: {
        en: "Deal status updated successfully",
        ar: "تم تحديث حالة الصفقة بنجاح",
    },
    assignmentUpdated: {
        en: "Deal assignment updated successfully",
        ar: "تم تحديث تعيين الصفقة بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create deal",
            ar: "فشل في إنشاء الصفقة",
        },
        updateFailed: {
            en: "Failed to update deal",
            ar: "فشل في تحديث الصفقة",
        },
        deleteFailed: {
            en: "Failed to delete deal",
            ar: "فشل في حذف الصفقة",
        },
        retrieveFailed: {
            en: "Failed to retrieve deals",
            ar: "فشل في استرجاع الصفقات",
        },
        dealNotFound: {
            en: "Deal not found",
            ar: "الصفقة غير موجودة",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        closedDealEdit: {
            en: "Cannot edit a deal that is already won or lost",
            ar: "لا يمكن تعديل صفقة تم كسبها أو خسارتها بالفعل",
        },
        invalidCloseDate: {
            en: "Expected close date cannot be in the past",
            ar: "لا يمكن أن يكون تاريخ الإغلاق المتوقع في الماضي",
        },
    },
};
let DealsController = class DealsController {
    constructor() {
        // Check if employee exists and is active
        this.checkEmployeeExists = async (employeeId) => {
            const employee = await index_1.prismaService.prisma.employee.findFirst({
                where: {
                    id: employeeId,
                    isActive: true,
                    isDeleted: false,
                },
            });
            return !!employee;
        };
        // Check if deal is closed (won or lost)
        this.isDealClosed = (status) => {
            return status === client_1.DealStatus.WON || status === client_1.DealStatus.LOST;
        };
        this.createDeal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate expected close date is not in the past
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const closeDate = new Date(data.expectedCloseDate);
                closeDate.setHours(0, 0, 0, 0);
                if (closeDate < today) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.invalidCloseDate, 400);
                }
                // Check if assigned employee exists (if provided)
                if (data.assignedEmployeeId) {
                    const employeeExists = await this.checkEmployeeExists(data.assignedEmployeeId);
                    if (!employeeExists) {
                        throw new ApplicationError_1.ApplicationError(dealMessages.errors.employeeNotFound, 404);
                    }
                }
                // Create deal
                const deal = await index_1.prismaService.prisma.deal.create({
                    data: {
                        dealName: data.dealName,
                        clientName: data.clientName,
                        dealValue: data.dealValue,
                        expectedCloseDate: data.expectedCloseDate,
                        closeProbability: data.closeProbability,
                        forecastValue: data.forecastValue,
                        priority: data.priority || client_1.DealPriority.MEDIUM,
                        status: data.status || client_1.DealStatus.NEW,
                        assignedEmployeeId: data.assignedEmployeeId || null,
                    },
                    include: {
                        assignedEmployee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, deal, dealMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getDeals = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { priority, status, assignedEmployeeId, search, page, limit, sortBy, sortOrder, minValue, maxValue, dateFrom, dateTo, } = req.query;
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
                if (assignedEmployeeId)
                    where.assignedEmployeeId = assignedEmployeeId;
                // Value range filter
                if (minValue || maxValue) {
                    where.dealValue = {};
                    if (minValue)
                        where.dealValue.gte = Number(minValue);
                    if (maxValue)
                        where.dealValue.lte = Number(maxValue);
                }
                // Date range filter
                if (dateFrom || dateTo) {
                    where.expectedCloseDate = {};
                    if (dateFrom)
                        where.expectedCloseDate.gte = new Date(dateFrom);
                    if (dateTo)
                        where.expectedCloseDate.lte = new Date(dateTo);
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { dealName: { contains: searchString, mode: "insensitive" } },
                        { clientName: { contains: searchString, mode: "insensitive" } },
                        {
                            assignedEmployee: {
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
                const total = await index_1.prismaService.prisma.deal.count({ where });
                // Fetch paginated deals
                const deals = await index_1.prismaService.prisma.deal.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        assignedEmployee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                // Calculate summary statistics
                const [totalValue, priorityStats, statusStats] = await Promise.all([
                    this.getTotalDealValue(),
                    this.getDealCountByPriority(),
                    this.getDealCountByStatus(),
                ]);
                // Format response with pagination
                const response = {
                    items: deals,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    summary: {
                        totalActive: total,
                        totalValue: totalValue,
                        byPriority: priorityStats,
                        byStatus: statusStats,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, dealMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getTotalDealValue = async () => {
            const result = await index_1.prismaService.prisma.deal.aggregate({
                where: {
                    isActive: true,
                    status: { notIn: [client_1.DealStatus.LOST] }, // Exclude lost deals
                },
                _sum: {
                    dealValue: true,
                },
            });
            return result._sum.dealValue || 0;
        };
        this.getDealCountByPriority = async () => {
            const counts = await index_1.prismaService.prisma.deal.groupBy({
                by: ["priority"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.priority] = item._count;
                return acc;
            }, {});
        };
        this.getDealCountByStatus = async () => {
            const counts = await index_1.prismaService.prisma.deal.groupBy({
                by: ["status"],
                where: { isActive: true },
                _count: true,
            });
            return counts.reduce((acc, item) => {
                acc[item.status] = item._count;
                return acc;
            }, {});
        };
        this.getDealById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get deal by id
                const deal = await index_1.prismaService.prisma.deal.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        assignedEmployee: {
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
                if (!deal) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.dealNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, deal, dealMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateDeal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing deal
                const existingDeal = await index_1.prismaService.prisma.deal.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingDeal) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.dealNotFound, 404);
                }
                // Check if deal is closed (prevent editing closed deals)
                if (this.isDealClosed(existingDeal.status)) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.closedDealEdit, 400);
                }
                // Validate expected close date is not in the past (if being updated)
                if (data.expectedCloseDate) {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const closeDate = new Date(data.expectedCloseDate);
                    closeDate.setHours(0, 0, 0, 0);
                    if (closeDate < today) {
                        throw new ApplicationError_1.ApplicationError(dealMessages.errors.invalidCloseDate, 400);
                    }
                }
                // Check if assigned employee exists (if being updated)
                if (data.assignedEmployeeId !== undefined) {
                    if (data.assignedEmployeeId) {
                        const employeeExists = await this.checkEmployeeExists(data.assignedEmployeeId);
                        if (!employeeExists) {
                            throw new ApplicationError_1.ApplicationError(dealMessages.errors.employeeNotFound, 404);
                        }
                    }
                }
                // Update deal
                const updatedDeal = await index_1.prismaService.prisma.deal.update({
                    where: { id },
                    data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (data.dealName && { dealName: data.dealName })), (data.clientName && { clientName: data.clientName })), (data.dealValue && { dealValue: data.dealValue })), (data.expectedCloseDate && {
                        expectedCloseDate: data.expectedCloseDate,
                    })), (data.closeProbability !== undefined && {
                        closeProbability: data.closeProbability,
                    })), (data.forecastValue !== undefined && {
                        forecastValue: data.forecastValue,
                    })), (data.priority && { priority: data.priority })), (data.status && { status: data.status })), (data.assignedEmployeeId !== undefined && {
                        assignedEmployeeId: data.assignedEmployeeId,
                    })),
                    include: {
                        assignedEmployee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedDeal, dealMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteDeal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find deal to ensure it exists
                const deal = await index_1.prismaService.prisma.deal.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!deal) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.dealNotFound, 404);
                }
                // Soft delete by setting isActive to false
                await index_1.prismaService.prisma.deal.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, dealMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.updateDealStatus = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const { status } = req.body;
            try {
                // Find existing deal
                const existingDeal = await index_1.prismaService.prisma.deal.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingDeal) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.dealNotFound, 404);
                }
                // Update only the status
                const updatedDeal = await index_1.prismaService.prisma.deal.update({
                    where: { id },
                    data: { status },
                    include: {
                        assignedEmployee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedDeal, dealMessages.statusUpdated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.assignEmployee = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const { assignedEmployeeId } = req.body;
            try {
                // Find existing deal
                const existingDeal = await index_1.prismaService.prisma.deal.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingDeal) {
                    throw new ApplicationError_1.ApplicationError(dealMessages.errors.dealNotFound, 404);
                }
                // Check if employee exists (if assigning)
                if (assignedEmployeeId) {
                    const employeeExists = await this.checkEmployeeExists(assignedEmployeeId);
                    if (!employeeExists) {
                        throw new ApplicationError_1.ApplicationError(dealMessages.errors.employeeNotFound, 404);
                    }
                }
                // Update assignment
                const updatedDeal = await index_1.prismaService.prisma.deal.update({
                    where: { id },
                    data: { assignedEmployeeId: assignedEmployeeId || null },
                    include: {
                        assignedEmployee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedDeal, dealMessages.assignmentUpdated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Get deals assigned to a specific employee
        this.getEmployeeDeals = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { employeeId } = req.params;
            const { status, page, limit } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                    assignedEmployeeId: employeeId,
                };
                if (status)
                    where.status = status;
                // Get total count
                const total = await index_1.prismaService.prisma.deal.count({ where });
                // Fetch deals
                const deals = await index_1.prismaService.prisma.deal.findMany({
                    where,
                    orderBy: { createdAt: "desc" },
                    skip,
                    take: limitNumber,
                    include: {
                        assignedEmployee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                const response = {
                    items: deals,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, dealMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, dealMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
    }
};
exports.DealsController = DealsController;
exports.DealsController = DealsController = __decorate([
    (0, tsyringe_1.injectable)()
], DealsController);
//# sourceMappingURL=deal.controller.js.map