"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VacationController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const vacationMessages = {
    created: {
        en: "Vacation request created successfully",
        ar: "تم إنشاء طلب الإجازة بنجاح",
    },
    updated: {
        en: "Vacation request updated successfully",
        ar: "تم تحديث طلب الإجازة بنجاح",
    },
    deleted: {
        en: "Vacation request deleted successfully",
        ar: "تم حذف طلب الإجازة بنجاح",
    },
    retrieved: {
        en: "Vacation requests retrieved successfully",
        ar: "تم استرجاع طلبات الإجازة بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create vacation request",
            ar: "فشل في إنشاء طلب الإجازة",
        },
        updateFailed: {
            en: "Failed to update vacation request",
            ar: "فشل في تحديث طلب الإجازة",
        },
        deleteFailed: {
            en: "Failed to delete vacation request",
            ar: "فشل في حذف طلب الإجازة",
        },
        retrieveFailed: {
            en: "Failed to retrieve vacation requests",
            ar: "فشل في استرجاع طلبات الإجازة",
        },
        vacationNotFound: {
            en: "Vacation request not found",
            ar: "طلب الإجازة غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        vacationStarted: {
            en: "Cannot delete or modify a vacation that has already started",
            ar: "لا يمكن حذف أو تعديل إجازة بدأت بالفعل",
        },
        overlappingVacation: {
            en: "Employee already has a vacation scheduled during this period",
            ar: "لدى الموظف إجازة مجدولة بالفعل خلال هذه الفترة",
        },
    },
};
let VacationController = class VacationController {
    constructor() {
        // Convert all methods to arrow functions to preserve 'this' context
        // Calculate the duration in days between two dates
        this.calculateDuration = (startDate, endDate) => {
            const diffTime = endDate.getTime() - startDate.getTime();
            return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
        };
        // Check if vacation has already started
        this.hasVacationStarted = (startDate) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return startDate <= today;
        };
        // Check for overlapping vacations
        this.checkOverlappingVacations = async (employeeId, startDate, endDate, excludeVacationId) => {
            const where = {
                employeeId,
                OR: [
                    // New vacation starts during existing vacation
                    { startDate: { lte: startDate }, endDate: { gte: startDate } },
                    // New vacation ends during existing vacation
                    { startDate: { lte: endDate }, endDate: { gte: endDate } },
                    // New vacation encompasses existing vacation
                    { startDate: { gte: startDate }, endDate: { lte: endDate } },
                ],
            };
            if (excludeVacationId) {
                where.id = { not: excludeVacationId };
            }
            const count = await index_1.prismaService.prisma.vacation.count({ where });
            return count > 0;
        };
        this.createVacation = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Verify employee exists
                const employee = await index_1.prismaService.prisma.employee.findUnique({
                    where: { id: data.employeeId },
                });
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.employeeNotFound, 404);
                }
                // Check for overlapping vacations
                const hasOverlap = await this.checkOverlappingVacations(data.employeeId, data.startDate, data.endDate);
                if (hasOverlap) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.overlappingVacation, 400);
                }
                // Calculate duration
                const duration = this.calculateDuration(data.startDate, data.endDate);
                // Create vacation record
                const vacation = await index_1.prismaService.prisma.vacation.create({
                    data: {
                        employeeId: data.employeeId,
                        type: data.type,
                        startDate: data.startDate,
                        endDate: data.endDate,
                        duration,
                        status: data.status,
                    },
                    include: {
                        employee: {
                            select: {
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, vacation, vacationMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vacationMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateVacation = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing vacation
                const vacation = await index_1.prismaService.prisma.vacation.findUnique({
                    where: { id },
                });
                if (!vacation) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.vacationNotFound, 404);
                }
                // Check if vacation has already started
                if (this.hasVacationStarted(vacation.startDate)) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.vacationStarted, 400);
                }
                // Prepare update data
                const startDate = data.startDate || vacation.startDate;
                const endDate = data.endDate || vacation.endDate;
                // Check for overlapping vacations if dates changed
                if (data.startDate || data.endDate) {
                    const hasOverlap = await this.checkOverlappingVacations(vacation.employeeId, startDate, endDate, id);
                    if (hasOverlap) {
                        throw new ApplicationError_1.ApplicationError(vacationMessages.errors.overlappingVacation, 400);
                    }
                }
                // Calculate duration
                const duration = this.calculateDuration(startDate, endDate);
                // Update vacation
                const updatedVacation = await index_1.prismaService.prisma.vacation.update({
                    where: { id },
                    data: {
                        type: data.type,
                        startDate,
                        endDate,
                        duration,
                        status: data.status,
                    },
                    include: {
                        employee: {
                            select: {
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedVacation, vacationMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vacationMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteVacation = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find vacation to ensure it exists
                const vacation = await index_1.prismaService.prisma.vacation.findUnique({
                    where: { id },
                });
                if (!vacation) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.vacationNotFound, 404);
                }
                // Check if vacation has already started
                if (this.hasVacationStarted(vacation.startDate)) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.vacationStarted, 400);
                }
                // Delete vacation
                await index_1.prismaService.prisma.vacation.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, vacationMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vacationMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getVacations = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { employeeId, type, status, startDate, endDate, page, limit } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {};
                if (employeeId)
                    where.employeeId = employeeId;
                if (type)
                    where.type = type;
                if (status)
                    where.status = status;
                // Date filtering
                if (startDate || endDate) {
                    where.OR = [];
                    if (startDate) {
                        where.OR.push({
                            startDate: { gte: new Date(startDate) },
                        });
                    }
                    if (endDate) {
                        where.OR.push({
                            endDate: { lte: new Date(endDate) },
                        });
                    }
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.vacation.count({ where });
                // Fetch paginated vacations with employee info
                const vacations = await index_1.prismaService.prisma.vacation.findMany({
                    where,
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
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
                    items: vacations,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, vacationMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, vacationMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getVacationById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const vacation = await index_1.prismaService.prisma.vacation.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                });
                if (!vacation) {
                    throw new ApplicationError_1.ApplicationError(vacationMessages.errors.vacationNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, vacation, vacationMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vacationMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.VacationController = VacationController;
exports.VacationController = VacationController = __decorate([
    (0, tsyringe_1.injectable)()
], VacationController);
//# sourceMappingURL=vacation.controller.js.map