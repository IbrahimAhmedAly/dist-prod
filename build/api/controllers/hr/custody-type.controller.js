"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustodyTypeController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const custodyTypeMessages = {
    created: {
        en: "Custody type created successfully",
        ar: "تم إنشاء نوع الحضانة بنجاح",
    },
    updated: {
        en: "Custody type updated successfully",
        ar: "تم تحديث نوع الحضانة بنجاح",
    },
    deleted: {
        en: "Custody type deleted successfully",
        ar: "تم حذف نوع الحضانة بنجاح",
    },
    retrieved: {
        en: "Custody types retrieved successfully",
        ar: "تم استرجاع أنواع الحضانة بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create custody type",
            ar: "فشل في إنشاء نوع الحضانة",
        },
        updateFailed: {
            en: "Failed to update custody type",
            ar: "فشل في تحديث نوع الحضانة",
        },
        deleteFailed: {
            en: "Failed to delete custody type",
            ar: "فشل في حذف نوع الحضانة",
        },
        retrieveFailed: {
            en: "Failed to retrieve custody types",
            ar: "فشل في استرجاع أنواع الحضانة",
        },
        custodyTypeNotFound: {
            en: "Custody type not found",
            ar: "نوع الحضانة غير موجود",
        },
        duplicateName: {
            en: "Custody type with this name already exists",
            ar: "نوع الحضانة بهذا الاسم موجود بالفعل",
        },
        duplicateNameAr: {
            en: "Custody type with this Arabic name already exists",
            ar: "نوع الحضانة بهذا الاسم العربي موجود بالفعل",
        },
    },
};
let CustodyTypeController = class CustodyTypeController {
    constructor() {
        // Check for duplicate custody type name
        this.checkDuplicateName = async (name, nameAr, excludeCustodyTypeId) => {
            const where = {
                OR: [
                    { name: { equals: name, mode: "insensitive" } },
                    { nameAr: { equals: nameAr, mode: "insensitive" } },
                ],
                isActive: true,
            };
            if (excludeCustodyTypeId) {
                where.id = { not: excludeCustodyTypeId };
            }
            const existingCustodyTypes = await index_1.prismaService.prisma.custodyType.findMany({
                where,
                select: { name: true, nameAr: true },
            });
            const isDuplicateName = existingCustodyTypes.some((ct) => ct.name.toLowerCase() === name.toLowerCase());
            const isDuplicateNameAr = existingCustodyTypes.some((ct) => ct.nameAr.toLowerCase() === nameAr.toLowerCase());
            return { isDuplicateName, isDuplicateNameAr };
        };
        this.createCustodyType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check for duplicate names
                const { isDuplicateName, isDuplicateNameAr } = await this.checkDuplicateName(data.name, data.nameAr);
                if (isDuplicateName) {
                    throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.duplicateName, 400);
                }
                if (isDuplicateNameAr) {
                    throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.duplicateNameAr, 400);
                }
                // Create custody type
                const custodyType = await index_1.prismaService.prisma.custodyType.create({
                    data: {
                        name: data.name.trim(),
                        nameAr: data.nameAr.trim(),
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, custodyType, custodyTypeMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyTypeMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateCustodyType = async (req, res) => {
            var _a, _b;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing custody type
                const custodyType = await index_1.prismaService.prisma.custodyType.findUnique({
                    where: { id },
                });
                if (!custodyType) {
                    throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.custodyTypeNotFound, 404);
                }
                // Check for duplicate names if they are being updated
                if (data.name || data.nameAr) {
                    const nameToCheck = ((_a = data.name) === null || _a === void 0 ? void 0 : _a.trim()) || custodyType.name;
                    const nameArToCheck = ((_b = data.nameAr) === null || _b === void 0 ? void 0 : _b.trim()) || custodyType.nameAr;
                    const { isDuplicateName, isDuplicateNameAr } = await this.checkDuplicateName(nameToCheck, nameArToCheck, id);
                    if (isDuplicateName &&
                        data.name &&
                        data.name.trim() !== custodyType.name) {
                        throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.duplicateName, 400);
                    }
                    if (isDuplicateNameAr &&
                        data.nameAr &&
                        data.nameAr.trim() !== custodyType.nameAr) {
                        throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.duplicateNameAr, 400);
                    }
                }
                // Update custody type
                const updatedCustodyType = await index_1.prismaService.prisma.custodyType.update({
                    where: { id },
                    data: Object.assign(Object.assign({}, (data.name && { name: data.name.trim() })), (data.nameAr && { nameAr: data.nameAr.trim() })),
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedCustodyType, custodyTypeMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyTypeMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteCustodyType = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find custody type to ensure it exists
                const custodyType = await index_1.prismaService.prisma.custodyType.findUnique({
                    where: { id },
                });
                if (!custodyType) {
                    throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.custodyTypeNotFound, 404);
                }
                // Soft delete custody type by setting isActive to false
                await index_1.prismaService.prisma.custodyType.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, custodyTypeMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyTypeMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getCustodyTypes = async (req, res) => {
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
                // Search filter
                if (search) {
                    where.OR = [
                        { name: { contains: search, mode: "insensitive" } },
                        { nameAr: { contains: search, mode: "insensitive" } },
                    ];
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.custodyType.count({ where });
                // Fetch paginated custody types
                const custodyTypes = await index_1.prismaService.prisma.custodyType.findMany({
                    where,
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Format response with pagination
                const response = {
                    items: custodyTypes,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, custodyTypeMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, custodyTypeMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getCustodyTypeById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const custodyType = await index_1.prismaService.prisma.custodyType.findUnique({
                    where: { id, isActive: true },
                });
                if (!custodyType) {
                    throw new ApplicationError_1.ApplicationError(custodyTypeMessages.errors.custodyTypeNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, custodyType, custodyTypeMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyTypeMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.CustodyTypeController = CustodyTypeController;
exports.CustodyTypeController = CustodyTypeController = __decorate([
    (0, tsyringe_1.injectable)()
], CustodyTypeController);
//# sourceMappingURL=custody-type.controller.js.map