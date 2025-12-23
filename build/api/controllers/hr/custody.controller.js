"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustodyController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const custodyMessages = {
    created: {
        en: "Custody created successfully",
        ar: "تم إنشاء العهدة بنجاح",
    },
    updated: {
        en: "Custody updated successfully",
        ar: "تم تحديث العهدة بنجاح",
    },
    deleted: {
        en: "Custody deleted successfully",
        ar: "تم حذف العهدة بنجاح",
    },
    assigned: {
        en: "Custody assigned to employee successfully",
        ar: "تم تخصيص العهدة للموظف بنجاح",
    },
    retrieved: {
        en: "Custodies retrieved successfully",
        ar: "تم استرجاع العهد بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create custody",
            ar: "فشل في إنشاء العهدة",
        },
        updateFailed: {
            en: "Failed to update custody",
            ar: "فشل في تحديث العهدة",
        },
        deleteFailed: {
            en: "Failed to delete custody",
            ar: "فشل في حذف العهدة",
        },
        assignFailed: {
            en: "Failed to assign custody",
            ar: "فشل في تخصيص العهدة",
        },
        retrieveFailed: {
            en: "Failed to retrieve custodies",
            ar: "فشل في استرجاع العهد",
        },
        custodyNotFound: {
            en: "Custody not found",
            ar: "العهدة غير موجودة",
        },
        custodyTypeNotFound: {
            en: "Custody type not found",
            ar: "نوع العهدة غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        duplicateCustodyName: {
            en: "Custody with this name already exists",
            ar: "العهدة بهذا الاسم موجودة بالفعل",
        },
        duplicateSerialNumber: {
            en: "Custody with this serial number already exists",
            ar: "العهدة برقم السيريال هذا موجودة بالفعل",
        },
        serialRequiredForType: {
            en: "Serial number is required for this custody type",
            ar: "رقم السيريال مطلوب لهذا النوع من العهدة",
        },
        itemsRequiredForType: {
            en: "Items are required for this custody type",
            ar: "العناصر مطلوبة لهذا النوع من العهدة",
        },
        serialNotAllowedForType: {
            en: "Serial number is not allowed for this custody type",
            ar: "رقم السيريال غير مسموح لهذا النوع من العهدة",
        },
        itemsNotAllowedForType: {
            en: "Items are not allowed for this custody type",
            ar: "العناصر غير مسموحة لهذا النوع من العهدة",
        },
        custodyAlreadyAssigned: {
            en: "Custody is already assigned to an employee",
            ar: "العهدة مخصصة بالفعل لموظف",
        },
        custodyNotAvailable: {
            en: "Custody is not available for assignment",
            ar: "العهدة غير متاحة للتخصيص",
        },
        cannotSetUnavailableWhenAssigned: {
            en: "Cannot set custody as unavailable when it's assigned to an employee",
            ar: "لا يمكن تعيين العهدة كغير متاحة عندما تكون مخصصة لموظف",
        },
        cannotChangeAssignedStatus: {
            en: "Cannot change status of assigned custody through update",
            ar: "لا يمكن تغيير حالة العهدة المخصصة من خلال التحديث",
        },
        cannotDeleteAssignedCustody: {
            en: "Cannot delete custody that is assigned to an employee",
            ar: "لا يمكن حذف العهدة المخصصة لموظف",
        },
        invalidStatusTransition: {
            en: "Invalid status transition",
            ar: "انتقال حالة غير صالح",
        },
    },
};
let CustodyController = class CustodyController {
    constructor() {
        // Validate custody type requirements
        this.validateCustodyTypeRequirements = (type, serialNumber, items) => {
            switch (type) {
                case "WITH_SERIAL":
                    if (!serialNumber) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.serialRequiredForType, 400);
                    }
                    if (items && items.length > 0) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.itemsNotAllowedForType, 400);
                    }
                    break;
                case "WITH_ITEMS":
                    if (!items || items.length === 0) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.itemsRequiredForType, 400);
                    }
                    if (serialNumber) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.serialNotAllowedForType, 400);
                    }
                    break;
                case "WITH_SERIAL_AND_ITEMS":
                    if (!serialNumber) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.serialRequiredForType, 400);
                    }
                    if (!items || items.length === 0) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.itemsRequiredForType, 400);
                    }
                    break;
            }
        };
        // Check for duplicate custody name
        this.checkDuplicateCustodyName = async (custodyName, excludeCustodyId) => {
            const where = {
                custodyName: { equals: custodyName.trim(), mode: "insensitive" },
                isActive: true,
            };
            if (excludeCustodyId) {
                where.id = { not: excludeCustodyId };
            }
            const count = await index_1.prismaService.prisma.custody.count({ where });
            return count > 0;
        };
        // Check for duplicate serial number
        this.checkDuplicateSerialNumber = async (serialNumber, excludeCustodyId) => {
            const where = {
                serialNumber,
                isActive: true,
            };
            if (excludeCustodyId) {
                where.id = { not: excludeCustodyId };
            }
            const count = await index_1.prismaService.prisma.custody.count({ where });
            return count > 0;
        };
        this.createCustody = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Validate custody type exists
                const custodyType = await index_1.prismaService.prisma.custodyType.findUnique({
                    where: { id: data.custodyTypeId, isActive: true },
                });
                if (!custodyType) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyTypeNotFound, 404);
                }
                // Validate custody type requirements
                this.validateCustodyTypeRequirements(data.type, data.serialNumber, data.items);
                // Check for duplicate custody name
                const hasDuplicateName = await this.checkDuplicateCustodyName(data.custodyName);
                if (hasDuplicateName) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.duplicateCustodyName, 400);
                }
                // Check for duplicate serial number if provided
                if (data.serialNumber) {
                    const hasDuplicateSerial = await this.checkDuplicateSerialNumber(data.serialNumber);
                    if (hasDuplicateSerial) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.duplicateSerialNumber, 400);
                    }
                }
                // Create custody with transaction to handle items
                const custody = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    const newCustody = await tx.custody.create({
                        data: {
                            custodyName: data.custodyName.trim(),
                            type: data.type,
                            serialNumber: data.serialNumber,
                            custodyTypeId: data.custodyTypeId,
                            status: "AVAILABLE", // Default status
                        },
                        include: {
                            custodyType: {
                                select: {
                                    id: true,
                                    name: true,
                                    nameAr: true,
                                },
                            },
                            items: true,
                        },
                    });
                    // Create items if provided
                    if (data.items && data.items.length > 0) {
                        await tx.custodyItem.createMany({
                            data: data.items.map((item) => ({
                                item: item.trim(),
                                custodyId: newCustody.id,
                            })),
                        });
                        // Fetch custody with items
                        return await tx.custody.findUnique({
                            where: { id: newCustody.id },
                            include: {
                                custodyType: {
                                    select: {
                                        id: true,
                                        name: true,
                                        nameAr: true,
                                    },
                                },
                                items: true,
                            },
                        });
                    }
                    return newCustody;
                });
                success_interceptor_1.SuccessInterceptor.send(res, custody, custodyMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateCustody = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing custody
                const custody = await index_1.prismaService.prisma.custody.findUnique({
                    where: { id, isActive: true },
                    include: { items: true },
                });
                if (!custody) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyNotFound, 404);
                }
                // Validate status transitions
                if (data.status) {
                    // Cannot change status if currently assigned to employee
                    if (custody.status === "ASSIGNED_TO_EMPLOYEE") {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.cannotChangeAssignedStatus, 400);
                    }
                    // Cannot set to unavailable if assigned to employee
                    if (data.status === "UNAVAILABLE" && custody.assignedToId) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.cannotSetUnavailableWhenAssigned, 400);
                    }
                }
                // Validate custody type if being updated
                if (data.custodyTypeId) {
                    const custodyType = await index_1.prismaService.prisma.custodyType.findUnique({
                        where: { id: data.custodyTypeId, isActive: true },
                    });
                    if (!custodyType) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyTypeNotFound, 404);
                    }
                }
                // Validate type requirements if type is being updated
                if (data.type) {
                    const serialNumber = data.serialNumber !== undefined
                        ? data.serialNumber
                        : custody.serialNumber;
                    const items = data.items !== undefined
                        ? data.items
                        : custody.items.map((item) => item.item);
                    this.validateCustodyTypeRequirements(data.type, serialNumber || undefined, items);
                }
                // Check for duplicate custody name if being updated
                if (data.custodyName && data.custodyName.trim() !== custody.custodyName) {
                    const hasDuplicateName = await this.checkDuplicateCustodyName(data.custodyName, id);
                    if (hasDuplicateName) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.duplicateCustodyName, 400);
                    }
                }
                // Check for duplicate serial number if being updated
                if (data.serialNumber && data.serialNumber !== custody.serialNumber) {
                    const hasDuplicateSerial = await this.checkDuplicateSerialNumber(data.serialNumber, id);
                    if (hasDuplicateSerial) {
                        throw new ApplicationError_1.ApplicationError(custodyMessages.errors.duplicateSerialNumber, 400);
                    }
                }
                // Update custody with transaction
                const updatedCustody = await index_1.prismaService.prisma.$transaction(async (tx) => {
                    // Update main custody record
                    const updated = await tx.custody.update({
                        where: { id },
                        data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, (data.custodyName && { custodyName: data.custodyName.trim() })), (data.type && { type: data.type })), (data.serialNumber !== undefined && {
                            serialNumber: data.serialNumber,
                        })), (data.custodyTypeId && { custodyTypeId: data.custodyTypeId })), (data.status && { status: data.status })),
                    });
                    // Handle items update if provided
                    if (data.items !== undefined) {
                        // Delete existing items
                        await tx.custodyItem.deleteMany({
                            where: { custodyId: id },
                        });
                        // Create new items if any
                        if (data.items.length > 0) {
                            await tx.custodyItem.createMany({
                                data: data.items.map((item) => ({
                                    item: item.trim(),
                                    custodyId: id,
                                })),
                            });
                        }
                    }
                    // Return updated custody with relations
                    return await tx.custody.findUnique({
                        where: { id },
                        include: {
                            custodyType: {
                                select: {
                                    id: true,
                                    name: true,
                                    nameAr: true,
                                },
                            },
                            items: true,
                            assignedTo: {
                                select: {
                                    id: true,
                                    name: true,
                                    employeeId: true,
                                },
                            },
                        },
                    });
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedCustody, custodyMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.assignCustody = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find custody
                const custody = await index_1.prismaService.prisma.custody.findUnique({
                    where: { id, isActive: true },
                });
                if (!custody) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyNotFound, 404);
                }
                // Check if custody is available for assignment
                if (custody.status !== "AVAILABLE") {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyNotAvailable, 400);
                }
                // Check if custody is already assigned
                if (custody.assignedToId) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyAlreadyAssigned, 400);
                }
                // Find employee
                const employee = await index_1.prismaService.prisma.employee.findUnique({
                    where: { id: data.employeeId, isActive: true },
                });
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.employeeNotFound, 404);
                }
                // Assign custody to employee
                const assignedCustody = await index_1.prismaService.prisma.custody.update({
                    where: { id },
                    data: {
                        assignedToId: data.employeeId,
                        status: "ASSIGNED_TO_EMPLOYEE",
                    },
                    include: {
                        custodyType: {
                            select: {
                                id: true,
                                name: true,
                                nameAr: true,
                            },
                        },
                        items: true,
                        assignedTo: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, assignedCustody, custodyMessages.assigned);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyMessages.errors.assignFailed, 500, undefined, error);
                }
            }
        };
        this.deleteCustody = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find custody
                const custody = await index_1.prismaService.prisma.custody.findUnique({
                    where: { id, isActive: true },
                });
                if (!custody) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyNotFound, 404);
                }
                // Cannot delete if assigned to employee
                if (custody.assignedToId) {
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.cannotDeleteAssignedCustody, 400);
                }
                // Soft delete custody
                await index_1.prismaService.prisma.custody.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, custodyMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getCustodies = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, custodyTypeId, type, status, assignedToId, page, limit } = req.query;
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
                if (custodyTypeId)
                    where.custodyTypeId = custodyTypeId;
                if (type)
                    where.type = type;
                if (status)
                    where.status = status;
                if (assignedToId)
                    where.assignedToId = assignedToId;
                // Search filter
                if (search) {
                    where.OR = [
                        { custodyName: { contains: search, mode: "insensitive" } },
                        { serialNumber: { equals: parseInt(search) || undefined } },
                    ];
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.custody.count({ where });
                // Fetch paginated custodies
                const custodies = await index_1.prismaService.prisma.custody.findMany({
                    where,
                    include: {
                        custodyType: {
                            select: {
                                id: true,
                                name: true,
                                nameAr: true,
                            },
                        },
                        items: true,
                        assignedTo: {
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
                    items: custodies,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, custodyMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, custodyMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getCustodyById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const custody = await index_1.prismaService.prisma.custody.findUnique({
                    where: { id, isActive: true },
                    include: {
                        custodyType: {
                            select: {
                                id: true,
                                name: true,
                                nameAr: true,
                            },
                        },
                        items: true,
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
                    throw new ApplicationError_1.ApplicationError(custodyMessages.errors.custodyNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, custody, custodyMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, custodyMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.CustodyController = CustodyController;
exports.CustodyController = CustodyController = __decorate([
    (0, tsyringe_1.injectable)()
], CustodyController);
//# sourceMappingURL=custody.controller.js.map