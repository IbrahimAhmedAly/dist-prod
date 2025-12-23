"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehiclesController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const vehicleMessages = {
    created: {
        en: "Vehicle created successfully",
        ar: "تم إنشاء المركبة بنجاح",
    },
    updated: {
        en: "Vehicle updated successfully",
        ar: "تم تحديث المركبة بنجاح",
    },
    deleted: {
        en: "Vehicle deleted successfully",
        ar: "تم حذف المركبة بنجاح",
    },
    retrieved: {
        en: "Vehicles retrieved successfully",
        ar: "تم استرجاع المركبات بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create vehicle",
            ar: "فشل في إنشاء المركبة",
        },
        updateFailed: {
            en: "Failed to update vehicle",
            ar: "فشل في تحديث المركبة",
        },
        deleteFailed: {
            en: "Failed to delete vehicle",
            ar: "فشل في حذف المركبة",
        },
        retrieveFailed: {
            en: "Failed to retrieve vehicles",
            ar: "فشل في استرجاع المركبات",
        },
        vehicleNotFound: {
            en: "Vehicle not found",
            ar: "المركبة غير موجودة",
        },
        supervisorNotFound: {
            en: "Supervisor not found",
            ar: "المشرف غير موجود",
        },
        driverNotFound: {
            en: "Driver not found",
            ar: "السائق غير موجود",
        },
        plateNumberExists: {
            en: "A vehicle with this plate number already exists",
            ar: "توجد مركبة بهذا الرقم اللوحة بالفعل",
        },
        invalidStudentCount: {
            en: "Number of students cannot exceed number of seats",
            ar: "عدد الطلاب لا يمكن أن يتجاوز عدد المقاعد",
        },
    },
};
let VehiclesController = class VehiclesController {
    constructor() {
        // Check if plate number already exists
        this.checkPlateNumberExists = async (plateNumber, excludeId) => {
            const existingVehicle = await index_1.prismaService.prisma.vehicle.findFirst({
                where: Object.assign({ plateNumber: plateNumber, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingVehicle;
        };
        // Create vehicle
        this.createVehicle = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if plate number already exists
                const plateExists = await this.checkPlateNumberExists(data.plateNumber);
                if (plateExists) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.plateNumberExists, 400);
                }
                // Validate number of students doesn't exceed seats
                if (data.numberOfStudents > data.numberOfSeats) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.invalidStudentCount, 400);
                }
                // Verify supervisor exists
                const supervisor = await index_1.prismaService.prisma.employee.findFirst({
                    where: {
                        id: data.supervisorId,
                        isActive: true,
                    },
                });
                if (!supervisor) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.supervisorNotFound, 404);
                }
                // Verify driver exists
                const driver = await index_1.prismaService.prisma.employee.findFirst({
                    where: {
                        id: data.driverNameId,
                        isActive: true,
                    },
                });
                if (!driver) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.driverNotFound, 404);
                }
                // Create vehicle
                const vehicle = await index_1.prismaService.prisma.vehicle.create({
                    data: {
                        supervisorId: data.supervisorId,
                        driverNameId: data.driverNameId,
                        plateNumber: data.plateNumber,
                        numberOfSeats: data.numberOfSeats,
                        numberOfStudents: data.numberOfStudents || 0,
                        busFees: data.busFees,
                        busKm: data.busKm,
                    },
                    include: {
                        supervisor: {
                            select: { id: true, name: true, email: true },
                        },
                        driverName: {
                            select: { id: true, name: true, email: true },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, vehicle, vehicleMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vehicleMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        // Get vehicles (matches your table structure)
        this.getVehicles = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, supervisorId, driverNameId, page, limit, sortBy, sortOrder, } = req.query;
            try {
                // Parse pagination
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filters
                const where = {
                    isActive: true,
                };
                if (supervisorId)
                    where.supervisorId = supervisorId;
                if (driverNameId)
                    where.driverNameId = driverNameId;
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { plateNumber: { contains: searchString, mode: "insensitive" } },
                        {
                            supervisor: {
                                name: { contains: searchString, mode: "insensitive" },
                            },
                        },
                        {
                            driverName: {
                                name: { contains: searchString, mode: "insensitive" },
                            },
                        },
                    ];
                }
                // Sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = { [sortField]: sortDirection };
                // Get total count
                const total = await index_1.prismaService.prisma.vehicle.count({ where });
                // Fetch vehicles with supervisor and driver info
                const vehicles = await index_1.prismaService.prisma.vehicle.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                    include: {
                        supervisor: {
                            select: { id: true, name: true, email: true },
                        },
                        driverName: {
                            select: { id: true, name: true, email: true },
                        },
                    },
                });
                // Format data to match your UI structure
                const formattedVehicles = vehicles.map((vehicle) => {
                    var _a, _b;
                    const emptySeats = vehicle.numberOfSeats - vehicle.numberOfStudents;
                    return {
                        id: vehicle.id,
                        supervisor: ((_a = vehicle.supervisor) === null || _a === void 0 ? void 0 : _a.name) || "Unknown",
                        plateNumber: vehicle.plateNumber,
                        driverName: ((_b = vehicle.driverName) === null || _b === void 0 ? void 0 : _b.name) || "Unknown",
                        noOfSeats: vehicle.numberOfSeats,
                        emptySeats: emptySeats > 0 ? emptySeats : "-",
                        busFees: `${vehicle.busFees} KWD`,
                        // Include full data for editing
                        supervisorId: vehicle.supervisorId,
                        driverNameId: vehicle.driverNameId,
                        numberOfStudents: vehicle.numberOfStudents,
                        busKm: vehicle.busKm,
                        createdAt: vehicle.createdAt,
                        updatedAt: vehicle.updatedAt,
                    };
                });
                const response = {
                    items: formattedVehicles,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, vehicleMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, vehicleMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Get single vehicle
        this.getVehicleById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const vehicle = await index_1.prismaService.prisma.vehicle.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                    include: {
                        supervisor: {
                            select: { id: true, name: true, email: true },
                        },
                        driverName: {
                            select: { id: true, name: true, email: true },
                        },
                    },
                });
                if (!vehicle) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.vehicleNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, vehicle, vehicleMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vehicleMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        // Update vehicle
        this.updateVehicle = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing vehicle
                const existingVehicle = await index_1.prismaService.prisma.vehicle.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingVehicle) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.vehicleNotFound, 404);
                }
                // Check if plate number already exists (if being updated)
                if (data.plateNumber &&
                    data.plateNumber !== existingVehicle.plateNumber) {
                    const plateExists = await this.checkPlateNumberExists(data.plateNumber, id);
                    if (plateExists) {
                        throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.plateNumberExists, 400);
                    }
                }
                // Validate number of students doesn't exceed seats
                const numberOfSeats = data.numberOfSeats || existingVehicle.numberOfSeats;
                const numberOfStudents = data.numberOfStudents !== undefined
                    ? data.numberOfStudents
                    : existingVehicle.numberOfStudents;
                if (numberOfStudents > numberOfSeats) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.invalidStudentCount, 400);
                }
                // Verify supervisor exists if being updated
                if (data.supervisorId &&
                    data.supervisorId !== existingVehicle.supervisorId) {
                    const supervisor = await index_1.prismaService.prisma.employee.findFirst({
                        where: {
                            id: data.supervisorId,
                            isActive: true,
                        },
                    });
                    if (!supervisor) {
                        throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.supervisorNotFound, 404);
                    }
                }
                // Verify driver exists if being updated
                if (data.driverNameId &&
                    data.driverNameId !== existingVehicle.driverNameId) {
                    const driver = await index_1.prismaService.prisma.employee.findFirst({
                        where: {
                            id: data.driverNameId,
                            isActive: true,
                        },
                    });
                    if (!driver) {
                        throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.driverNotFound, 404);
                    }
                }
                // Build update data
                const updateData = {};
                if (data.supervisorId)
                    updateData.supervisorId = data.supervisorId;
                if (data.driverNameId)
                    updateData.driverNameId = data.driverNameId;
                if (data.plateNumber)
                    updateData.plateNumber = data.plateNumber;
                if (data.numberOfSeats)
                    updateData.numberOfSeats = data.numberOfSeats;
                if (data.numberOfStudents !== undefined)
                    updateData.numberOfStudents = data.numberOfStudents;
                if (data.busFees)
                    updateData.busFees = data.busFees;
                if (data.busKm)
                    updateData.busKm = data.busKm;
                // Update vehicle
                const updatedVehicle = await index_1.prismaService.prisma.vehicle.update({
                    where: { id },
                    data: updateData,
                    include: {
                        supervisor: {
                            select: { id: true, name: true, email: true },
                        },
                        driverName: {
                            select: { id: true, name: true, email: true },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedVehicle, vehicleMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vehicleMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Delete vehicle
        this.deleteVehicle = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find vehicle to ensure it exists
                const vehicle = await index_1.prismaService.prisma.vehicle.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!vehicle) {
                    throw new ApplicationError_1.ApplicationError(vehicleMessages.errors.vehicleNotFound, 404);
                }
                // Soft delete (set isActive to false)
                await index_1.prismaService.prisma.vehicle.update({
                    where: { id },
                    data: { isActive: false },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, vehicleMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, vehicleMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.VehiclesController = VehiclesController;
exports.VehiclesController = VehiclesController = __decorate([
    (0, tsyringe_1.injectable)()
], VehiclesController);
//# sourceMappingURL=vehicles.controller.js.map