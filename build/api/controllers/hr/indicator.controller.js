"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IndicatorController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const indicatorMessages = {
    created: {
        en: "Indicator created successfully",
        ar: "تم إنشاء المؤشر بنجاح",
    },
    updated: {
        en: "Indicator updated successfully",
        ar: "تم تحديث المؤشر بنجاح",
    },
    deleted: {
        en: "Indicator deleted successfully",
        ar: "تم حذف المؤشر بنجاح",
    },
    retrieved: {
        en: "Indicators retrieved successfully",
        ar: "تم استرجاع المؤشرات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create indicator",
            ar: "فشل في إنشاء المؤشر",
        },
        updateFailed: {
            en: "Failed to update indicator",
            ar: "فشل في تحديث المؤشر",
        },
        deleteFailed: {
            en: "Failed to delete indicator",
            ar: "فشل في حذف المؤشر",
        },
        retrieveFailed: {
            en: "Failed to retrieve indicators",
            ar: "فشل في استرجاع المؤشرات",
        },
        indicatorNotFound: {
            en: "Indicator not found",
            ar: "المؤشر غير موجود",
        },
        branchNotFound: {
            en: "Branch not found",
            ar: "الفرع غير موجود",
        },
        departmentNotFound: {
            en: "Department not found",
            ar: "القسم غير موجود",
        },
        jobTitleNotFound: {
            en: "Job title not found",
            ar: "المسمى الوظيفي غير موجود",
        },
        duplicateIndicator: {
            en: "Indicator already exists for this branch, department, and job title combination",
            ar: "المؤشر موجود بالفعل لهذا المزيج من الفرع والقسم والمسمى الوظيفي",
        },
    },
};
let IndicatorController = class IndicatorController {
    constructor() {
        // Check for duplicate indicator combination
        this.checkDuplicateIndicator = async (branchId, departmentId, jobTitleId, excludeIndicatorId) => {
            const where = {
                branchId,
                departmentId,
                jobTitleId,
            };
            if (excludeIndicatorId) {
                where.id = { not: excludeIndicatorId };
            }
            const count = await index_1.prismaService.prisma.indicator.count({ where });
            return count > 0;
        };
        // Validate related entities exist
        this.validateRelatedEntities = async (branchId, departmentId, jobTitleId) => {
            // Check if branch exists
            const branch = await index_1.prismaService.prisma.branch.findUnique({
                where: { id: branchId },
            });
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.branchNotFound, 404);
            }
            // Check if department exists
            const department = await index_1.prismaService.prisma.department.findUnique({
                where: { id: departmentId },
            });
            if (!department) {
                throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.departmentNotFound, 404);
            }
            // Check if job title exists
            const jobTitle = await index_1.prismaService.prisma.jobTitle.findUnique({
                where: { id: jobTitleId },
            });
            if (!jobTitle) {
                throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.jobTitleNotFound, 404);
            }
            return { branch, department, jobTitle };
        };
        this.createIndicator = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate related entities exist
                await this.validateRelatedEntities(data.branchId, data.departmentId, data.jobTitleId);
                // Check for duplicate indicator combination
                const hasDuplicate = await this.checkDuplicateIndicator(data.branchId, data.departmentId, data.jobTitleId);
                if (hasDuplicate) {
                    throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.duplicateIndicator, 400);
                }
                // Create indicator
                const indicator = await index_1.prismaService.prisma.indicator.create({
                    data: {
                        branchId: data.branchId,
                        departmentId: data.departmentId,
                        jobTitleId: data.jobTitleId,
                        performanceAttendanceRate: data.performanceAttendanceRate,
                    },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        department: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        jobTitle: {
                            select: {
                                id: true,
                                name: true,
                                color: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, indicator, indicatorMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, indicatorMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateIndicator = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing indicator
                const indicator = await index_1.prismaService.prisma.indicator.findUnique({
                    where: { id },
                });
                if (!indicator) {
                    throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.indicatorNotFound, 404);
                }
                // If updating branch, department, or jobTitle, validate related entities
                if (data.branchId || data.departmentId || data.jobTitleId) {
                    const branchId = data.branchId || indicator.branchId;
                    const departmentId = data.departmentId || indicator.departmentId;
                    const jobTitleId = data.jobTitleId || indicator.jobTitleId;
                    await this.validateRelatedEntities(branchId, departmentId, jobTitleId);
                    // Check for duplicate if combination is changing
                    if (branchId !== indicator.branchId ||
                        departmentId !== indicator.departmentId ||
                        jobTitleId !== indicator.jobTitleId) {
                        const hasDuplicate = await this.checkDuplicateIndicator(branchId, departmentId, jobTitleId, id);
                        if (hasDuplicate) {
                            throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.duplicateIndicator, 400);
                        }
                    }
                }
                // Update indicator
                const updatedIndicator = await index_1.prismaService.prisma.indicator.update({
                    where: { id },
                    data: {
                        branchId: data.branchId,
                        departmentId: data.departmentId,
                        jobTitleId: data.jobTitleId,
                        performanceAttendanceRate: data.performanceAttendanceRate,
                    },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        department: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        jobTitle: {
                            select: {
                                id: true,
                                name: true,
                                color: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedIndicator, indicatorMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, indicatorMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteIndicator = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find indicator to ensure it exists
                const indicator = await index_1.prismaService.prisma.indicator.findUnique({
                    where: { id },
                });
                if (!indicator) {
                    throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.indicatorNotFound, 404);
                }
                // Delete indicator
                await index_1.prismaService.prisma.indicator.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, indicatorMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, indicatorMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getIndicators = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, branchId, departmentId, jobTitleId, performanceAttendanceRate, page, limit, } = req.query;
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
                if (branchId)
                    where.branchId = branchId;
                if (departmentId)
                    where.departmentId = departmentId;
                if (jobTitleId)
                    where.jobTitleId = jobTitleId;
                if (performanceAttendanceRate) {
                    where.performanceAttendanceRate = parseInt(performanceAttendanceRate);
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.indicator.count({ where });
                // Fetch paginated indicators with all required related data
                const indicators = await index_1.prismaService.prisma.indicator.findMany({
                    where,
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        department: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        jobTitle: {
                            select: {
                                id: true,
                                name: true,
                                color: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Format response data
                const formattedIndicators = indicators.map((indicator) => ({
                    id: indicator.id,
                    branchId: indicator.branchId,
                    branchName: indicator.branch.name,
                    departmentId: indicator.departmentId,
                    departmentName: indicator.department.name,
                    jobTitleId: indicator.jobTitleId,
                    jobTitleName: indicator.jobTitle.name,
                    jobTitleColor: indicator.jobTitle.color,
                    performanceAttendanceRate: indicator.performanceAttendanceRate,
                    isActive: indicator.isActive,
                    createdAt: indicator.createdAt,
                    updatedAt: indicator.updatedAt,
                }));
                // Format response with pagination
                const response = {
                    items: formattedIndicators,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, indicatorMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, indicatorMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getIndicatorById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const indicator = await index_1.prismaService.prisma.indicator.findUnique({
                    where: { id },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        department: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        jobTitle: {
                            select: {
                                id: true,
                                name: true,
                                color: true,
                            },
                        },
                    },
                });
                if (!indicator) {
                    throw new ApplicationError_1.ApplicationError(indicatorMessages.errors.indicatorNotFound, 404);
                }
                // Format response
                const formattedIndicator = {
                    id: indicator.id,
                    branchId: indicator.branchId,
                    branchName: indicator.branch.name,
                    departmentId: indicator.departmentId,
                    departmentName: indicator.department.name,
                    jobTitleId: indicator.jobTitleId,
                    jobTitleName: indicator.jobTitle.name,
                    jobTitleColor: indicator.jobTitle.color,
                    performanceAttendanceRate: indicator.performanceAttendanceRate,
                    isActive: indicator.isActive,
                    createdAt: indicator.createdAt,
                    updatedAt: indicator.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedIndicator, indicatorMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, indicatorMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.IndicatorController = IndicatorController;
exports.IndicatorController = IndicatorController = __decorate([
    (0, tsyringe_1.injectable)()
], IndicatorController);
//# sourceMappingURL=indicator.controller.js.map