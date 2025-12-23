"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfluencerProgramsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const influencerProgramMessages = {
    created: {
        en: "Influencer program created successfully",
        ar: "تم إنشاء برنامج المؤثر بنجاح",
    },
    updated: {
        en: "Influencer program updated successfully",
        ar: "تم تحديث برنامج المؤثر بنجاح",
    },
    deleted: {
        en: "Influencer program deleted successfully",
        ar: "تم حذف برنامج المؤثر بنجاح",
    },
    retrieved: {
        en: "Influencer programs retrieved successfully",
        ar: "تم استرجاع برامج المؤثرين بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create influencer program",
            ar: "فشل في إنشاء برنامج المؤثر",
        },
        updateFailed: {
            en: "Failed to update influencer program",
            ar: "فشل في تحديث برنامج المؤثر",
        },
        deleteFailed: {
            en: "Failed to delete influencer program",
            ar: "فشل في حذف برنامج المؤثر",
        },
        retrieveFailed: {
            en: "Failed to retrieve influencer programs",
            ar: "فشل في استرجاع برامج المؤثرين",
        },
        programNotFound: {
            en: "Influencer program not found",
            ar: "برنامج المؤثر غير موجود",
        },
        couponCodeAlreadyExists: {
            en: "A program with this coupon code already exists",
            ar: "يوجد برنامج بهذا الرمز بالفعل",
        },
    },
};
let InfluencerProgramsController = class InfluencerProgramsController {
    constructor() {
        // Check if coupon code already exists
        this.checkCouponCodeExists = async (couponCode, excludeId) => {
            const existingProgram = await index_1.prismaService.prisma.influencerProgram.findFirst({
                where: Object.assign({ couponCode: couponCode }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingProgram;
        };
        this.createInfluencerProgram = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if coupon code already exists
                const codeExists = await this.checkCouponCodeExists(data.couponCode);
                if (codeExists) {
                    throw new ApplicationError_1.ApplicationError(influencerProgramMessages.errors.couponCodeAlreadyExists, 400);
                }
                // Create influencer program
                const program = await index_1.prismaService.prisma.influencerProgram.create({
                    data: {
                        influencerName: data.influencerName,
                        couponCode: data.couponCode,
                        couponPercentage: data.couponPercentage,
                        revenueSharePercentage: data.revenueSharePercentage,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, program, influencerProgramMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, influencerProgramMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getInfluencerPrograms = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, page, limit, sortBy, sortOrder, isActive } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {};
                // Handle isActive filter if provided
                if (isActive !== undefined) {
                    where.isActive = isActive === "true";
                }
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { influencerName: { contains: searchString, mode: "insensitive" } },
                        { couponCode: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Build sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.influencerProgram.count({
                    where,
                });
                // Fetch paginated influencer programs
                const programs = await index_1.prismaService.prisma.influencerProgram.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                });
                // Format response with pagination
                const response = {
                    items: programs,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, influencerProgramMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, influencerProgramMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getInfluencerProgramById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get influencer program by id
                const program = await index_1.prismaService.prisma.influencerProgram.findFirst({
                    where: { id },
                });
                if (!program) {
                    throw new ApplicationError_1.ApplicationError(influencerProgramMessages.errors.programNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, program, influencerProgramMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, influencerProgramMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateInfluencerProgram = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing influencer program
                const existingProgram = await index_1.prismaService.prisma.influencerProgram.findFirst({
                    where: { id },
                });
                if (!existingProgram) {
                    throw new ApplicationError_1.ApplicationError(influencerProgramMessages.errors.programNotFound, 404);
                }
                // Check if coupon code already exists (if being updated)
                if (data.couponCode && data.couponCode !== existingProgram.couponCode) {
                    const codeExists = await this.checkCouponCodeExists(data.couponCode, id);
                    if (codeExists) {
                        throw new ApplicationError_1.ApplicationError(influencerProgramMessages.errors.couponCodeAlreadyExists, 400);
                    }
                }
                // Update influencer program
                const updatedProgram = await index_1.prismaService.prisma.influencerProgram.update({
                    where: { id },
                    data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (data.influencerName !== undefined && {
                        influencerName: data.influencerName,
                    })), (data.couponCode !== undefined && {
                        couponCode: data.couponCode,
                    })), (data.couponPercentage !== undefined && {
                        couponPercentage: data.couponPercentage,
                    })), (data.revenueSharePercentage !== undefined && {
                        revenueSharePercentage: data.revenueSharePercentage,
                    })), (data.isActive !== undefined && { isActive: data.isActive })),
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedProgram, influencerProgramMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, influencerProgramMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteInfluencerProgram = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find influencer program to ensure it exists
                const program = await index_1.prismaService.prisma.influencerProgram.findFirst({
                    where: { id },
                });
                if (!program) {
                    throw new ApplicationError_1.ApplicationError(influencerProgramMessages.errors.programNotFound, 404);
                }
                // Delete the influencer program
                await index_1.prismaService.prisma.influencerProgram.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, influencerProgramMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, influencerProgramMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.InfluencerProgramsController = InfluencerProgramsController;
exports.InfluencerProgramsController = InfluencerProgramsController = __decorate([
    (0, tsyringe_1.injectable)()
], InfluencerProgramsController);
//# sourceMappingURL=influencer-program.controller.js.map