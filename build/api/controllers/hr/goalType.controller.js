"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalTypeController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const goalTypeMessages = {
    created: {
        en: "Goal type created successfully",
        ar: "تم إنشاء نوع الهدف بنجاح",
    },
    updated: {
        en: "Goal type updated successfully",
        ar: "تم تحديث نوع الهدف بنجاح",
    },
    deleted: {
        en: "Goal type deleted successfully",
        ar: "تم حذف نوع الهدف بنجاح",
    },
    retrieved: {
        en: "Goal types retrieved successfully",
        ar: "تم استرجاع أنواع الأهداف بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create goal type",
            ar: "فشل في إنشاء نوع الهدف",
        },
        updateFailed: {
            en: "Failed to update goal type",
            ar: "فشل في تحديث نوع الهدف",
        },
        deleteFailed: {
            en: "Failed to delete goal type",
            ar: "فشل في حذف نوع الهدف",
        },
        retrieveFailed: {
            en: "Failed to retrieve goal types",
            ar: "فشل في استرجاع أنواع الأهداف",
        },
        goalTypeNotFound: {
            en: "Goal type not found",
            ar: "نوع الهدف غير موجود",
        },
        duplicateGoalType: {
            en: "Goal type with this name already exists",
            ar: "نوع الهدف بهذا الاسم موجود بالفعل",
        },
    },
};
let GoalTypeController = class GoalTypeController {
    constructor() {
        // Check for duplicate goal type names
        this.checkDuplicateGoalType = async (nameEn, nameAr, excludeGoalTypeId) => {
            const where = {
                OR: [
                    {
                        nameEn: {
                            equals: nameEn,
                            mode: "insensitive",
                        },
                    },
                    {
                        nameAr: {
                            equals: nameAr,
                            mode: "insensitive",
                        },
                    },
                ],
            };
            if (excludeGoalTypeId) {
                where.id = { not: excludeGoalTypeId };
            }
            const count = await index_1.prismaService.prisma.goalType.count({ where });
            return count > 0;
        };
        this.createGoalType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check for duplicate goal type names
                const hasDuplicate = await this.checkDuplicateGoalType(data.nameEn, data.nameAr);
                if (hasDuplicate) {
                    throw new ApplicationError_1.ApplicationError(goalTypeMessages.errors.duplicateGoalType, 400);
                }
                // Create goal type
                const goalType = await index_1.prismaService.prisma.goalType.create({
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, goalType, goalTypeMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalTypeMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateGoalType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing goal type
                const goalType = await index_1.prismaService.prisma.goalType.findUnique({
                    where: { id },
                });
                if (!goalType) {
                    throw new ApplicationError_1.ApplicationError(goalTypeMessages.errors.goalTypeNotFound, 404);
                }
                // Check for duplicate if names are changing
                if (data.nameEn || data.nameAr) {
                    const nameEn = data.nameEn || goalType.nameEn;
                    const nameAr = data.nameAr || goalType.nameAr;
                    if (nameEn !== goalType.nameEn || nameAr !== goalType.nameAr) {
                        const hasDuplicate = await this.checkDuplicateGoalType(nameEn, nameAr, id);
                        if (hasDuplicate) {
                            throw new ApplicationError_1.ApplicationError(goalTypeMessages.errors.duplicateGoalType, 400);
                        }
                    }
                }
                // Update goal type
                const updatedGoalType = await index_1.prismaService.prisma.goalType.update({
                    where: { id },
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedGoalType, goalTypeMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalTypeMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteGoalType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find goal type to ensure it exists
                const goalType = await index_1.prismaService.prisma.goalType.findUnique({
                    where: { id },
                });
                if (!goalType) {
                    throw new ApplicationError_1.ApplicationError(goalTypeMessages.errors.goalTypeNotFound, 404);
                }
                // Delete goal type
                await index_1.prismaService.prisma.goalType.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, goalTypeMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalTypeMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getGoalTypes = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, page, limit } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                // Search in both English and Arabic names
                if (search) {
                    where.OR = [
                        {
                            nameEn: {
                                contains: search,
                                mode: "insensitive",
                            },
                        },
                        {
                            nameAr: {
                                contains: search,
                                mode: "insensitive",
                            },
                        },
                    ];
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.goalType.count({ where });
                // Fetch paginated goal types
                const goalTypes = await index_1.prismaService.prisma.goalType.findMany({
                    where,
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Format response with pagination
                const response = {
                    items: goalTypes,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, goalTypeMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, goalTypeMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getGoalTypeById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const goalType = await index_1.prismaService.prisma.goalType.findUnique({
                    where: { id },
                });
                if (!goalType) {
                    throw new ApplicationError_1.ApplicationError(goalTypeMessages.errors.goalTypeNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, goalType, goalTypeMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, goalTypeMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.GoalTypeController = GoalTypeController;
exports.GoalTypeController = GoalTypeController = __decorate([
    (0, tsyringe_1.injectable)()
], GoalTypeController);
//# sourceMappingURL=goalType.controller.js.map