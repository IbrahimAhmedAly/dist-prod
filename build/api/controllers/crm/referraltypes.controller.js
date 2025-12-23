"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferralTypesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const referralTypeMessages = {
    created: {
        en: "Referral type created successfully",
        ar: "تم إنشاء نوع الإحالة بنجاح",
    },
    updated: {
        en: "Referral type updated successfully",
        ar: "تم تحديث نوع الإحالة بنجاح",
    },
    deleted: {
        en: "Referral type deleted successfully",
        ar: "تم حذف نوع الإحالة بنجاح",
    },
    retrieved: {
        en: "Referral types retrieved successfully",
        ar: "تم استرجاع أنواع الإحالات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create referral type",
            ar: "فشل في إنشاء نوع الإحالة",
        },
        updateFailed: {
            en: "Failed to update referral type",
            ar: "فشل في تحديث نوع الإحالة",
        },
        deleteFailed: {
            en: "Failed to delete referral type",
            ar: "فشل في حذف نوع الإحالة",
        },
        retrieveFailed: {
            en: "Failed to retrieve referral types",
            ar: "فشل في استرجاع أنواع الإحالات",
        },
        referralTypeNotFound: {
            en: "Referral type not found",
            ar: "نوع الإحالة غير موجود",
        },
        nameEnAlreadyExists: {
            en: "A referral type with this English name already exists",
            ar: "يوجد نوع إحالة بهذا الاسم الإنجليزي بالفعل",
        },
        nameArAlreadyExists: {
            en: "A referral type with this Arabic name already exists",
            ar: "يوجد نوع إحالة بهذا الاسم العربي بالفعل",
        },
        hasRelatedReferrals: {
            en: "Cannot delete referral type that has related referrals",
            ar: "لا يمكن حذف نوع الإحالة الذي له إحالات مرتبطة",
        },
    },
};
let ReferralTypesController = class ReferralTypesController {
    constructor() {
        // Check if English name already exists
        this.checkNameEnExists = async (nameEn, excludeId) => {
            const existing = await index_1.prismaService.prisma.referralType.findFirst({
                where: Object.assign({ nameEn: nameEn, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existing;
        };
        // Check if Arabic name already exists
        this.checkNameArExists = async (nameAr, excludeId) => {
            const existing = await index_1.prismaService.prisma.referralType.findFirst({
                where: Object.assign({ nameAr: nameAr, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existing;
        };
        this.createReferralType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if English name already exists
                const nameEnExists = await this.checkNameEnExists(data.nameEn);
                if (nameEnExists) {
                    throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.nameEnAlreadyExists, 400);
                }
                // Check if Arabic name already exists
                const nameArExists = await this.checkNameArExists(data.nameAr);
                if (nameArExists) {
                    throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.nameArAlreadyExists, 400);
                }
                // Create referral type
                const referralType = await index_1.prismaService.prisma.referralType.create({
                    data: {
                        nameEn: data.nameEn,
                        nameAr: data.nameAr,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, referralType, referralTypeMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralTypeMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getReferralTypes = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, page, limit, sortBy, sortOrder } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { nameEn: { contains: searchString, mode: "insensitive" } },
                        { nameAr: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Build sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.referralType.count({ where });
                // Fetch paginated referral types
                const referralTypes = await index_1.prismaService.prisma.referralType.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        _count: {
                            select: {
                                referrals: true,
                            },
                        },
                    },
                });
                // Format response with pagination
                const response = {
                    items: referralTypes,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    summary: {
                        totalActive: total,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, referralTypeMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, referralTypeMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getReferralTypeById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get referral type by id
                const referralType = await index_1.prismaService.prisma.referralType.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        _count: {
                            select: {
                                referrals: true,
                            },
                        },
                    },
                });
                if (!referralType) {
                    throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.referralTypeNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, referralType, referralTypeMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralTypeMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateReferralType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing referral type
                const existingReferralType = await index_1.prismaService.prisma.referralType.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingReferralType) {
                    throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.referralTypeNotFound, 404);
                }
                // Check if English name already exists (if being updated)
                if (data.nameEn && data.nameEn !== existingReferralType.nameEn) {
                    const nameEnExists = await this.checkNameEnExists(data.nameEn, id);
                    if (nameEnExists) {
                        throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.nameEnAlreadyExists, 400);
                    }
                }
                // Check if Arabic name already exists (if being updated)
                if (data.nameAr && data.nameAr !== existingReferralType.nameAr) {
                    const nameArExists = await this.checkNameArExists(data.nameAr, id);
                    if (nameArExists) {
                        throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.nameArAlreadyExists, 400);
                    }
                }
                // Build update data
                const updateData = {};
                if (data.nameEn)
                    updateData.nameEn = data.nameEn;
                if (data.nameAr)
                    updateData.nameAr = data.nameAr;
                // Update referral type
                const updatedReferralType = await index_1.prismaService.prisma.referralType.update({
                    where: { id },
                    data: updateData,
                    include: {
                        _count: {
                            select: {
                                referrals: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedReferralType, referralTypeMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralTypeMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteReferralType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find referral type to ensure it exists
                const referralType = await index_1.prismaService.prisma.referralType.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        _count: {
                            select: {
                                referrals: true,
                            },
                        },
                    },
                });
                if (!referralType) {
                    throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.referralTypeNotFound, 404);
                }
                // Check if there are related referrals
                if (referralType._count.referrals > 0) {
                    throw new ApplicationError_1.ApplicationError(referralTypeMessages.errors.hasRelatedReferrals, 400);
                }
                // Soft delete by setting isActive to false
                await index_1.prismaService.prisma.referralType.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, referralTypeMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, referralTypeMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ReferralTypesController = ReferralTypesController;
exports.ReferralTypesController = ReferralTypesController = __decorate([
    (0, tsyringe_1.injectable)()
], ReferralTypesController);
//# sourceMappingURL=referraltypes.controller.js.map