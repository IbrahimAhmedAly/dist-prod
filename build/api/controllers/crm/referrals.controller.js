"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferralsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const client_1 = require("@prisma/client");
const referralMessages = {
    created: {
        en: "Referral created successfully",
        ar: "تم إنشاء الإحالة بنجاح",
    },
    updated: {
        en: "Referral updated successfully",
        ar: "تم تحديث الإحالة بنجاح",
    },
    deleted: {
        en: "Referral deleted successfully",
        ar: "تم حذف الإحالة بنجاح",
    },
    retrieved: {
        en: "Referrals retrieved successfully",
        ar: "تم استرجاع الإحالات بنجاح",
    },
    usageIncremented: {
        en: "Referral usage updated successfully",
        ar: "تم تحديث استخدام الإحالة بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create referral",
            ar: "فشل في إنشاء الإحالة",
        },
        updateFailed: {
            en: "Failed to update referral",
            ar: "فشل في تحديث الإحالة",
        },
        deleteFailed: {
            en: "Failed to delete referral",
            ar: "فشل في حذف الإحالة",
        },
        retrieveFailed: {
            en: "Failed to retrieve referrals",
            ar: "فشل في استرجاع الإحالات",
        },
        referralNotFound: {
            en: "Referral not found",
            ar: "الإحالة غير موجودة",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        referralTypeNotFound: {
            en: "Referral type not found",
            ar: "نوع الإحالة غير موجود",
        },
        referralCodeAlreadyExists: {
            en: "A referral with this code already exists",
            ar: "توجد إحالة بهذا الرمز بالفعل",
        },
        hasRelatedRecords: {
            en: "Cannot delete this referral as it is related to other records",
            ar: "لا يمكن حذف هذه الإحالة لأنها مرتبطة بسجلات أخرى",
        },
    },
};
let ReferralsController = class ReferralsController {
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
        // Check if referral type exists and is active
        this.checkReferralTypeExists = async (referralTypeId) => {
            const referralType = await index_1.prismaService.prisma.referralType.findFirst({
                where: {
                    id: referralTypeId,
                    isActive: true,
                },
            });
            return !!referralType;
        };
        // Check if referral code already exists
        this.checkReferralCodeExists = async (referralCode, excludeId) => {
            const existingReferral = await index_1.prismaService.prisma.referral.findFirst({
                where: Object.assign({ referralCode: referralCode, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingReferral;
        };
        this.createReferral = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if employee exists
                const employeeExists = await this.checkEmployeeExists(data.employeeId);
                if (!employeeExists) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.employeeNotFound, 404);
                }
                // Check if referral type exists
                const referralTypeExists = await this.checkReferralTypeExists(data.referralTypeId);
                if (!referralTypeExists) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralTypeNotFound, 404);
                }
                // Check if referral code already exists
                const codeExists = await this.checkReferralCodeExists(data.referralCode);
                if (codeExists) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralCodeAlreadyExists, 400);
                }
                // Create referral
                const referral = await index_1.prismaService.prisma.referral.create({
                    data: {
                        employeeId: data.employeeId,
                        referralCode: data.referralCode,
                        referralTo: data.referralTo,
                        referralTypeId: data.referralTypeId,
                        numberOfUsage: data.numberOfUsage || 0,
                        lastReferralDate: data.lastReferralDate
                            ? new Date(data.lastReferralDate)
                            : null,
                        // New benefit fields
                        benefitType: data.benefitType || client_1.BenefitType.PERCENTAGE,
                        benefitValue: data.benefitValue || 0,
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                        referralType: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, referral, referralMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getReferrals = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { referralTo, referralTypeId, employeeId, search, page, limit, sortBy, sortOrder, dateFrom, dateTo, benefitType, } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                if (referralTo)
                    where.referralTo = referralTo;
                if (referralTypeId)
                    where.referralTypeId = referralTypeId;
                if (employeeId)
                    where.employeeId = employeeId;
                if (benefitType)
                    where.benefitType = benefitType;
                // Date range filter (lastReferralDate)
                if (dateFrom || dateTo) {
                    where.lastReferralDate = {};
                    if (dateFrom)
                        where.lastReferralDate.gte = new Date(dateFrom);
                    if (dateTo)
                        where.lastReferralDate.lte = new Date(dateTo);
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { referralCode: { contains: searchString, mode: "insensitive" } },
                        {
                            employee: {
                                name: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            referralType: {
                                nameEn: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            referralType: {
                                nameAr: { contains: searchString, mode: "insensitive" },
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
                const total = await index_1.prismaService.prisma.referral.count({ where });
                // Fetch paginated referrals
                const referrals = await index_1.prismaService.prisma.referral.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                        referralType: true,
                    },
                });
                // Format response with pagination
                const response = {
                    items: referrals,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, referralMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getReferralById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get referral by id
                const referral = await index_1.prismaService.prisma.referral.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                email: true,
                                phoneNumber: true,
                            },
                        },
                        referralType: true,
                    },
                });
                if (!referral) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, referral, referralMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateReferral = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing referral
                const existingReferral = await index_1.prismaService.prisma.referral.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingReferral) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralNotFound, 404);
                }
                // Check if employee exists (if being updated)
                if (data.employeeId) {
                    const employeeExists = await this.checkEmployeeExists(data.employeeId);
                    if (!employeeExists) {
                        throw new ApplicationError_1.ApplicationError(referralMessages.errors.employeeNotFound, 404);
                    }
                }
                // Check if referral type exists (if being updated)
                if (data.referralTypeId) {
                    const referralTypeExists = await this.checkReferralTypeExists(data.referralTypeId);
                    if (!referralTypeExists) {
                        throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralTypeNotFound, 404);
                    }
                }
                // Check if referral code already exists (if being updated)
                if (data.referralCode &&
                    data.referralCode !== existingReferral.referralCode) {
                    const codeExists = await this.checkReferralCodeExists(data.referralCode, id);
                    if (codeExists) {
                        throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralCodeAlreadyExists, 400);
                    }
                }
                // Build update data
                const updateData = {};
                if (data.employeeId)
                    updateData.employeeId = data.employeeId;
                if (data.referralCode)
                    updateData.referralCode = data.referralCode;
                if (data.referralTo)
                    updateData.referralTo = data.referralTo;
                if (data.referralTypeId)
                    updateData.referralTypeId = data.referralTypeId;
                if (data.numberOfUsage !== undefined)
                    updateData.numberOfUsage = data.numberOfUsage;
                if (data.lastReferralDate !== undefined) {
                    updateData.lastReferralDate = data.lastReferralDate
                        ? new Date(data.lastReferralDate)
                        : null;
                }
                // New benefit fields
                if (data.benefitType !== undefined)
                    updateData.benefitType = data.benefitType;
                if (data.benefitValue !== undefined)
                    updateData.benefitValue = data.benefitValue;
                // Update referral
                const updatedReferral = await index_1.prismaService.prisma.referral.update({
                    where: { id },
                    data: updateData,
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                        referralType: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedReferral, referralMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteReferral = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find referral to ensure it exists
                const referral = await index_1.prismaService.prisma.referral.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!referral) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralNotFound, 404);
                }
                // Hard delete the referral
                await index_1.prismaService.prisma.referral.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, referralMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else if (error.code === "P2003" || error.code === "P2014") {
                    // Prisma foreign key constraint error
                    error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.hasRelatedRecords, 400, undefined, error);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        // Special endpoint to increment usage
        this.incrementUsage = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find referral to ensure it exists
                const referral = await index_1.prismaService.prisma.referral.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!referral) {
                    throw new ApplicationError_1.ApplicationError(referralMessages.errors.referralNotFound, 404);
                }
                // Increment usage and update last referral date
                const updatedReferral = await index_1.prismaService.prisma.referral.update({
                    where: { id },
                    data: {
                        numberOfUsage: referral.numberOfUsage + 1,
                        lastReferralDate: new Date(),
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                        referralType: true,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedReferral, referralMessages.usageIncremented);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ReferralsController = ReferralsController;
exports.ReferralsController = ReferralsController = __decorate([
    (0, tsyringe_1.injectable)()
], ReferralsController);
//# sourceMappingURL=referrals.controller.js.map