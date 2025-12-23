"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustodyHandoverController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const custodyHandoverMessages = {
    created: {
        en: "Custody handover request created successfully",
        ar: "تم إنشاء طلب تسليم العهدة بنجاح",
    },
    processed: {
        en: "Custody handover processed successfully",
        ar: "تم معالجة تسليم العهدة بنجاح",
    },
    cancelled: {
        en: "Custody handover cancelled successfully",
        ar: "تم إلغاء تسليم العهدة بنجاح",
    },
    retrieved: {
        en: "Custody handovers retrieved successfully",
        ar: "تم استرجاع تسليمات العهد بنجاح",
    },
    scheduledHandoverProcessed: {
        en: "Scheduled handover processed successfully",
        ar: "تم معالجة التسليم المجدول بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create custody handover",
            ar: "فشل في إنشاء تسليم العهدة",
        },
        processFailed: {
            en: "Failed to process custody handover",
            ar: "فشل في معالجة تسليم العهدة",
        },
        cancelFailed: {
            en: "Failed to cancel custody handover",
            ar: "فشل في إلغاء تسليم العهدة",
        },
        retrieveFailed: {
            en: "Failed to retrieve custody handovers",
            ar: "فشل في استرجاع تسليمات العهد",
        },
        custodyNotFound: {
            en: "Custody not found",
            ar: "العهدة غير موجودة",
        },
        handoverNotFound: {
            en: "Custody handover not found",
            ar: "تسليم العهدة غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        custodyNotAssigned: {
            en: "Custody is not assigned to any employee",
            ar: "العهدة غير مخصصة لأي موظف",
        },
        custodyNotAssignedToEmployee: {
            en: "Custody is not assigned to this employee",
            ar: "العهدة غير مخصصة لهذا الموظف",
        },
        handoverDateInPast: {
            en: "Handover date cannot be in the past",
            ar: "تاريخ التسليم لا يمكن أن يكون في الماضي",
        },
        pendingHandoverExists: {
            en: "A pending handover already exists for this custody",
            ar: "يوجد بالفعل تسليم معلق لهذه العهدة",
        },
        handoverAlreadyProcessed: {
            en: "Handover has already been processed",
            ar: "تم معالجة التسليم بالفعل",
        },
        handoverAlreadyCancelled: {
            en: "Handover has already been cancelled",
            ar: "تم إلغاء التسليم بالفعل",
        },
        cannotCancelProcessedHandover: {
            en: "Cannot cancel a processed handover",
            ar: "لا يمكن إلغاء تسليم تم معالجته",
        },
        unauthorizedHandover: {
            en: "You are not authorized to create handover for this custody",
            ar: "غير مخول لك إنشاء تسليم لهذه العهدة",
        },
    },
};
let CustodyHandoverController = class CustodyHandoverController {
    constructor() {
        // Check if handover date is today
        this.isToday = (date) => {
            const today = new Date();
            const handoverDate = new Date(date);
            return (today.getFullYear() === handoverDate.getFullYear() &&
                today.getMonth() === handoverDate.getMonth() &&
                today.getDate() === handoverDate.getDate());
        };
        // Process handover immediately
        this.processHandoverImmediately = async (handoverId, processedBy) => {
            return await index_1.prismaService.prisma.$transaction(async (tx) => {
                // Get handover details
                const handover = await tx.custodyHandover.findUnique({
                    where: { id: handoverId },
                    include: { custody: true },
                });
                if (!handover) {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.handoverNotFound, 404);
                }
                // Update custody to unassign and make available
                await tx.custody.update({
                    where: { id: handover.custodyId },
                    data: {
                        assignedToId: null,
                        status: "AVAILABLE",
                    },
                });
                // Mark handover as completed
                const completedHandover = await tx.custodyHandover.update({
                    where: { id: handoverId },
                    data: {
                        status: "COMPLETED",
                        processedAt: new Date(),
                    },
                    include: {
                        custody: {
                            select: {
                                id: true,
                                custodyName: true,
                                type: true,
                                status: true,
                            },
                        },
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                return completedHandover;
            });
        };
        // Check for pending handover
        this.checkPendingHandover = async (custodyId) => {
            const count = await index_1.prismaService.prisma.custodyHandover.count({
                where: {
                    custodyId,
                    status: "PENDING",
                    isActive: true,
                },
            });
            return count > 0;
        };
        this.createHandover = async (req, res) => {
            var _a;
            const data = req.body;
            try {
                // Validate handover date is not in the past
                const handoverDate = new Date(data.handoverDate);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                handoverDate.setHours(0, 0, 0, 0);
                if (handoverDate < today) {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.handoverDateInPast, 400);
                }
                // Find custody and validate
                const custody = await index_1.prismaService.prisma.custody.findUnique({
                    where: { id: data.custodyId, isActive: true },
                    include: {
                        assignedTo: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                if (!custody) {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.custodyNotFound, 404);
                }
                // Check if custody is assigned
                if (!custody.assignedToId || custody.status !== "ASSIGNED_TO_EMPLOYEE") {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.custodyNotAssigned, 400);
                }
                // Check if custody is assigned to the requesting employee
                if (custody.assignedToId !== data.employeeId) {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.custodyNotAssignedToEmployee, 400);
                }
                // Check if employee exists
                const employee = await index_1.prismaService.prisma.employee.findUnique({
                    where: { id: data.employeeId, isActive: true },
                });
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.employeeNotFound, 404);
                }
                // Check for existing pending handover
                const hasPendingHandover = await this.checkPendingHandover(data.custodyId);
                if (hasPendingHandover) {
                    throw new ApplicationError_1.ApplicationError(custodyHandoverMessages.errors.pendingHandoverExists, 400);
                }
                // Create handover request
                const handover = await index_1.prismaService.prisma.custodyHandover.create({
                    data: {
                        custodyId: data.custodyId,
                        employeeId: data.employeeId,
                        handoverDate: new Date(data.handoverDate),
                        reason: (_a = data.reason) === null || _a === void 0 ? void 0 : _a.trim(),
                    },
                    include: {
                        custody: {
                            select: {
                                id: true,
                                custodyName: true,
                                type: true,
                                status: true,
                            },
                        },
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                // If handover date is today, process immediately
                if (this.isToday(new Date(data.handoverDate))) {
                    const processedHandover = await this.processHandoverImmediately(handover.id);
                    success_interceptor_1.SuccessInterceptor.send(res, processedHandover, custodyHandoverMessages.processed);
                }
                else {
                    // Schedule for future processing
                    success_interceptor_1.SuccessInterceptor.send(res, handover, custodyHandoverMessages.created);
                }
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyHandoverMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getHandovers = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, custodyId, employeeId, status, handoverDate, page, limit } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                // Direct filters
                if (custodyId)
                    where.custodyId = custodyId;
                if (employeeId)
                    where.employeeId = employeeId;
                if (status)
                    where.status = status;
                if (handoverDate) {
                    const date = new Date(handoverDate);
                    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
                    const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
                    where.handoverDate = {
                        gte: startOfDay,
                        lt: endOfDay,
                    };
                }
                // Search filter
                if (search) {
                    where.OR = [
                        {
                            custody: {
                                custodyName: { contains: search, mode: "insensitive" },
                            },
                        },
                        {
                            employee: {
                                name: { contains: search, mode: "insensitive" },
                            },
                        },
                        {
                            reason: { contains: search, mode: "insensitive" },
                        },
                    ];
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.custodyHandover.count({ where });
                // Fetch paginated handovers
                const handovers = await index_1.prismaService.prisma.custodyHandover.findMany({
                    where,
                    include: {
                        custody: {
                            select: {
                                id: true,
                                custodyName: true,
                                type: true,
                                status: true,
                                serialNumber: true,
                            },
                        },
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Format response with pagination
                const response = {
                    items: handovers,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, custodyHandoverMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, custodyHandoverMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Cron job method - process scheduled handovers
        this.processScheduledHandovers = async () => {
            try {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const endOfDay = new Date(today);
                endOfDay.setHours(23, 59, 59, 999);
                // Find all pending handovers for today
                const pendingHandovers = await index_1.prismaService.prisma.custodyHandover.findMany({
                    where: {
                        status: "PENDING",
                        isActive: true,
                        handoverDate: {
                            gte: today,
                            lte: endOfDay,
                        },
                    },
                });
                // Process each handover
                for (const handover of pendingHandovers) {
                    try {
                        await this.processHandoverImmediately(handover.id, "SYSTEM_CRON");
                        console.log(`Processed scheduled handover: ${handover.id}`);
                    }
                    catch (error) {
                        console.error(`Failed to process handover ${handover.id}:`, error);
                    }
                }
                console.log(`Processed ${pendingHandovers.length} scheduled handovers`);
            }
            catch (error) {
                console.error("Error in processScheduledHandovers:", error);
            }
        };
    }
};
exports.CustodyHandoverController = CustodyHandoverController;
exports.CustodyHandoverController = CustodyHandoverController = __decorate([
    (0, tsyringe_1.injectable)()
], CustodyHandoverController);
//# sourceMappingURL=custody-handover.controller.js.map