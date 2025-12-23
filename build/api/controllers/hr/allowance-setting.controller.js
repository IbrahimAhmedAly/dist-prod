"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllowanceSettingController = void 0;
const tsyringe_1 = require("tsyringe");
const client_1 = require("@prisma/client");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const allowanceSettingMessages = {
    created: {
        en: "Allowance setting created successfully",
        ar: "تم إنشاء إعداد البدل بنجاح",
    },
    updated: {
        en: "Allowance setting updated successfully",
        ar: "تم تحديث إعداد البدل بنجاح",
    },
    deleted: {
        en: "Allowance setting deleted successfully",
        ar: "تم حذف إعداد البدل بنجاح",
    },
    retrieved: {
        en: "Allowance setting retrieved successfully",
        ar: "تم استرجاع إعداد البدل بنجاح",
    },
    listed: {
        en: "Allowance settings listed successfully",
        ar: "تم سرد إعدادات البدلات بنجاح",
    },
    errors: {
        notFound: {
            en: "Allowance setting not found",
            ar: "لم يتم العثور على إعداد البدل",
        },
        createFailed: {
            en: "Failed to create allowance setting",
            ar: "فشل في إنشاء إعداد البدل",
        },
        updateFailed: {
            en: "Failed to update allowance setting",
            ar: "فشل في تحديث إعداد البدل",
        },
        deleteFailed: {
            en: "Failed to delete allowance setting",
            ar: "فشل في حذف إعداد البدل",
        },
        retrieveFailed: {
            en: "Failed to retrieve allowance setting",
            ar: "فشل في استرجاع إعداد البدل",
        },
        listFailed: {
            en: "Failed to list allowance settings",
            ar: "فشل في سرد إعدادات البدلات",
        },
        invalidInput: {
            en: "Invalid input data",
            ar: "بيانات إدخال غير صالحة",
        },
    },
};
let AllowanceSettingController = class AllowanceSettingController {
    async createAllowanceSetting(req, res) {
        const lang = res.locals.lang || "en";
        try {
            const { name, fees, description } = req.body;
            // Create allowance setting
            const allowanceSetting = await index_1.prismaService.prisma.allowanceSetting.create({
                data: {
                    name,
                    fees: new client_1.Prisma.Decimal(fees),
                    description,
                },
            });
            success_interceptor_1.SuccessInterceptor.send(res, allowanceSetting, allowanceSettingMessages.created, 201);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceSettingMessages.errors.createFailed, 500, undefined, error);
            }
        }
    }
    async updateAllowanceSetting(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Allowance setting ID is required",
                    ar: "معرف إعداد البدل مطلوب",
                }, 400);
            }
            // Check if the allowance setting exists
            const existingAllowanceSetting = await index_1.prismaService.prisma.allowanceSetting.findUnique({
                where: { id },
            });
            if (!existingAllowanceSetting) {
                throw new ApplicationError_1.ApplicationError(allowanceSettingMessages.errors.notFound, 404);
            }
            // Get data from request body
            const { name, fees, description, isActive } = req.body;
            // Update the allowance setting
            const updatedAllowanceSetting = await index_1.prismaService.prisma.allowanceSetting.update({
                where: { id },
                data: {
                    name,
                    fees: fees !== undefined ? new client_1.Prisma.Decimal(fees) : undefined,
                    description,
                    isActive,
                },
            });
            success_interceptor_1.SuccessInterceptor.send(res, updatedAllowanceSetting, allowanceSettingMessages.updated);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceSettingMessages.errors.updateFailed, 500, undefined, error);
            }
        }
    }
    async deleteAllowanceSetting(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Allowance setting ID is required",
                    ar: "معرف إعداد البدل مطلوب",
                }, 400);
            }
            // Check if the allowance setting exists
            const existingAllowanceSetting = await index_1.prismaService.prisma.allowanceSetting.findUnique({
                where: { id },
            });
            if (!existingAllowanceSetting) {
                throw new ApplicationError_1.ApplicationError(allowanceSettingMessages.errors.notFound, 404);
            }
            // Soft delete by setting isActive to false
            await index_1.prismaService.prisma.allowanceSetting.update({
                where: { id },
                data: { isActive: false },
            });
            success_interceptor_1.SuccessInterceptor.send(res, { id }, allowanceSettingMessages.deleted);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceSettingMessages.errors.deleteFailed, 500, undefined, error);
            }
        }
    }
    async getAllowanceSettingById(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Allowance setting ID is required",
                    ar: "معرف إعداد البدل مطلوب",
                }, 400);
            }
            // Find the allowance setting by ID
            const allowanceSetting = await index_1.prismaService.prisma.allowanceSetting.findUnique({
                where: { id },
            });
            if (!allowanceSetting) {
                throw new ApplicationError_1.ApplicationError(allowanceSettingMessages.errors.notFound, 404);
            }
            success_interceptor_1.SuccessInterceptor.send(res, allowanceSetting, allowanceSettingMessages.retrieved);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceSettingMessages.errors.retrieveFailed, 500, undefined, error);
            }
        }
    }
    async getAllAllowanceSettings(req, res) {
        const lang = res.locals.lang || "en";
        const { page = "1", limit = "10", search, status } = req.query;
        try {
            const pageNumber = parseInt(page, 10);
            const limitNumber = parseInt(limit, 10);
            const skip = (pageNumber - 1) * limitNumber;
            // Build where condition for search and status filter
            let where = {};
            if (search) {
                where = {
                    OR: [
                        { name: { contains: search, mode: "insensitive" } },
                        {
                            description: { contains: search, mode: "insensitive" },
                        },
                    ],
                };
            }
            if (status) {
                where.isActive = status === "active";
            }
            // Get all allowance settings with pagination
            const [allowanceSettings, total] = await Promise.all([
                index_1.prismaService.prisma.allowanceSetting.findMany({
                    where,
                    skip,
                    take: limitNumber,
                    orderBy: { createdAt: "desc" },
                }),
                index_1.prismaService.prisma.allowanceSetting.count({ where }),
            ]);
            success_interceptor_1.SuccessInterceptor.send(res, {
                data: allowanceSettings,
                pagination: {
                    page: pageNumber,
                    limit: limitNumber,
                    totalItems: total,
                    totalPages: Math.ceil(total / limitNumber),
                },
            }, allowanceSettingMessages.listed);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, allowanceSettingMessages.errors.listFailed, 500, undefined, error);
        }
    }
};
exports.AllowanceSettingController = AllowanceSettingController;
exports.AllowanceSettingController = AllowanceSettingController = __decorate([
    (0, tsyringe_1.injectable)()
], AllowanceSettingController);
//# sourceMappingURL=allowance-setting.controller.js.map