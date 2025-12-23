"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const goalMessages = {
    created: {
        en: "Goal created successfully",
        ar: "تم إنشاء الهدف بنجاح",
    },
    updated: {
        en: "Goal updated successfully",
        ar: "تم تحديث الهدف بنجاح",
    },
    deleted: {
        en: "Goal deleted successfully",
        ar: "تم حذف الهدف بنجاح",
    },
    retrieved: {
        en: "Goals retrieved successfully",
        ar: "تم استرجاع الأهداف بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create goal",
            ar: "فشل في إنشاء الهدف",
        },
        updateFailed: {
            en: "Failed to update goal",
            ar: "فشل في تحديث الهدف",
        },
        deleteFailed: {
            en: "Failed to delete goal",
            ar: "فشل في حذف الهدف",
        },
        retrieveFailed: {
            en: "Failed to retrieve goals",
            ar: "فشل في استرجاع الأهداف",
        },
        goalNotFound: {
            en: "Goal not found",
            ar: "الهدف غير موجود",
        },
        branchNotFound: {
            en: "Branch not found",
            ar: "الفرع غير موجود",
        },
        goalTypeNotFound: {
            en: "Goal type not found",
            ar: "نوع الهدف غير موجود",
        },
        endDateBeforeStartDate: {
            en: "End date cannot be before start date",
            ar: "لا يمكن أن يكون تاريخ الانتهاء قبل تاريخ البداية",
        },
    },
};
let GoalController = class GoalController {
    constructor() {
        // Validate related entities exist
        this.validateRelatedEntities = async (branchId, goalTypeId) => {
            // Check if branch exists
            const branch = await index_1.prismaService.prisma.branch.findUnique({
                where: { id: branchId },
            });
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(goalMessages.errors.branchNotFound, 404);
            }
            // Check if goal type exists
            const goalType = await index_1.prismaService.prisma.goalType.findUnique({
                where: { id: goalTypeId },
            });
            if (!goalType) {
                throw new ApplicationError_1.ApplicationError(goalMessages.errors.goalTypeNotFound, 404);
            }
            return { branch, goalType };
        };
        this.createGoal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate related entities exist
                await this.validateRelatedEntities(data.branchId, data.goalTypeId);
                // Validate end date is after start date
                if (data.endDate <= data.startDate) {
                    throw new ApplicationError_1.ApplicationError(goalMessages.errors.endDateBeforeStartDate, 400);
                }
                // Create goal
                const goal = await index_1.prismaService.prisma.goal.create({
                    data: {
                        branchId: data.branchId,
                        goalTypeId: data.goalTypeId,
                        startDate: data.startDate,
                        endDate: data.endDate,
                        subject: data.subject,
                        targetAchievement: data.targetAchievement,
                        description: data.description,
                        status: data.status,
                        rate: data.rate,
                        progress: data.progress,
                    },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        goalType: {
                            select: {
                                id: true,
                                nameEn: true,
                                nameAr: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, goal, goalMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateGoal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing goal
                const goal = await index_1.prismaService.prisma.goal.findUnique({
                    where: { id },
                });
                if (!goal) {
                    throw new ApplicationError_1.ApplicationError(goalMessages.errors.goalNotFound, 404);
                }
                // If updating branch or goalType, validate related entities
                if (data.branchId || data.goalTypeId) {
                    const branchId = data.branchId || goal.branchId;
                    const goalTypeId = data.goalTypeId || goal.goalTypeId;
                    await this.validateRelatedEntities(branchId, goalTypeId);
                }
                // Validate end date is after start date
                const startDate = data.startDate || goal.startDate;
                const endDate = data.endDate || goal.endDate;
                if (endDate <= startDate) {
                    throw new ApplicationError_1.ApplicationError(goalMessages.errors.endDateBeforeStartDate, 400);
                }
                // Update goal
                const updatedGoal = await index_1.prismaService.prisma.goal.update({
                    where: { id },
                    data: {
                        branchId: data.branchId,
                        goalTypeId: data.goalTypeId,
                        startDate: data.startDate,
                        endDate: data.endDate,
                        subject: data.subject,
                        targetAchievement: data.targetAchievement,
                        description: data.description,
                        status: data.status,
                        rate: data.rate,
                        progress: data.progress,
                    },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        goalType: {
                            select: {
                                id: true,
                                nameEn: true,
                                nameAr: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedGoal, goalMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteGoal = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find goal to ensure it exists
                const goal = await index_1.prismaService.prisma.goal.findUnique({
                    where: { id },
                });
                if (!goal) {
                    throw new ApplicationError_1.ApplicationError(goalMessages.errors.goalNotFound, 404);
                }
                // Delete goal
                await index_1.prismaService.prisma.goal.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, goalMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getGoals = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, branchId, goalTypeId, status, startDate, endDate, rate, page, limit, } = req.query;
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
                if (goalTypeId)
                    where.goalTypeId = goalTypeId;
                if (status)
                    where.status = status;
                if (rate)
                    where.rate = parseInt(rate);
                // Date filtering
                if (startDate || endDate) {
                    if (startDate) {
                        where.startDate = { gte: new Date(startDate) };
                    }
                    if (endDate) {
                        const endDateObj = new Date(endDate);
                        endDateObj.setHours(23, 59, 59, 999);
                        where.endDate = { lte: endDateObj };
                    }
                }
                // Search in subject, target achievement, and description
                if (search) {
                    where.OR = [
                        {
                            subject: {
                                contains: search,
                                mode: "insensitive",
                            },
                        },
                        {
                            targetAchievement: {
                                contains: search,
                                mode: "insensitive",
                            },
                        },
                        {
                            description: {
                                contains: search,
                                mode: "insensitive",
                            },
                        },
                    ];
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.goal.count({ where });
                // Fetch paginated goals with all required related data
                const goals = await index_1.prismaService.prisma.goal.findMany({
                    where,
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        goalType: {
                            select: {
                                id: true,
                                nameEn: true,
                                nameAr: true,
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
                const formattedGoals = goals.map((goal) => ({
                    id: goal.id,
                    branchId: goal.branchId,
                    branchName: goal.branch.name,
                    goalTypeId: goal.goalTypeId,
                    goalTypeName: lang === "ar" ? goal.goalType.nameAr : goal.goalType.nameEn,
                    goalTypeNameEn: goal.goalType.nameEn,
                    goalTypeNameAr: goal.goalType.nameAr,
                    startDate: goal.startDate,
                    endDate: goal.endDate,
                    subject: goal.subject,
                    targetAchievement: goal.targetAchievement,
                    description: goal.description,
                    status: goal.status,
                    rate: goal.rate,
                    progress: goal.progress,
                    isActive: goal.isActive,
                    createdAt: goal.createdAt,
                    updatedAt: goal.updatedAt,
                }));
                // Format response with pagination
                const response = {
                    items: formattedGoals,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, goalMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, goalMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getGoalById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const goal = await index_1.prismaService.prisma.goal.findUnique({
                    where: { id },
                    include: {
                        branch: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                        goalType: {
                            select: {
                                id: true,
                                nameEn: true,
                                nameAr: true,
                            },
                        },
                    },
                });
                if (!goal) {
                    throw new ApplicationError_1.ApplicationError(goalMessages.errors.goalNotFound, 404);
                }
                // Format response
                const formattedGoal = {
                    id: goal.id,
                    branchId: goal.branchId,
                    branchName: goal.branch.name,
                    goalTypeId: goal.goalTypeId,
                    goalTypeName: lang === "ar" ? goal.goalType.nameAr : goal.goalType.nameEn,
                    goalTypeNameEn: goal.goalType.nameEn,
                    goalTypeNameAr: goal.goalType.nameAr,
                    startDate: goal.startDate,
                    endDate: goal.endDate,
                    subject: goal.subject,
                    targetAchievement: goal.targetAchievement,
                    description: goal.description,
                    status: goal.status,
                    rate: goal.rate,
                    progress: goal.progress,
                    isActive: goal.isActive,
                    createdAt: goal.createdAt,
                    updatedAt: goal.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedGoal, goalMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.GoalController = GoalController;
exports.GoalController = GoalController = __decorate([
    (0, tsyringe_1.injectable)()
], GoalController);
//# sourceMappingURL=goal.controller.js.map