"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const client_1 = require("@prisma/client");
const attendanceMessages = {
    created: {
        en: "Attendance record created successfully",
        ar: "تم إنشاء سجل الحضور بنجاح",
    },
    updated: {
        en: "Attendance record updated successfully",
        ar: "تم تحديث سجل الحضور بنجاح",
    },
    clockTimeUpdated: {
        en: "Clock time updated successfully",
        ar: "تم تحديث وقت الحضور بنجاح",
    },
    deleted: {
        en: "Attendance record deleted successfully",
        ar: "تم حذف سجل الحضور بنجاح",
    },
    retrieved: {
        en: "Attendance records retrieved successfully",
        ar: "تم استرجاع سجلات الحضور بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create attendance record",
            ar: "فشل في إنشاء سجل الحضور",
        },
        updateFailed: {
            en: "Failed to update attendance record",
            ar: "فشل في تحديث سجل الحضور",
        },
        updateClockTimeFailed: {
            en: "Failed to update clock time",
            ar: "فشل في تحديث وقت الحضور",
        },
        deleteFailed: {
            en: "Failed to delete attendance record",
            ar: "فشل في حذف سجل الحضور",
        },
        retrieveFailed: {
            en: "Failed to retrieve attendance records",
            ar: "فشل في استرجاع سجلات الحضور",
        },
        attendanceNotFound: {
            en: "Attendance record not found",
            ar: "سجل الحضور غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        duplicateAttendance: {
            en: "Employee already has an attendance record for this date",
            ar: "لدى الموظف بالفعل سجل حضور لهذا التاريخ",
        },
        clockOutBeforeClockIn: {
            en: "Clock-out time cannot be before clock-in time",
            ar: "لا يمكن أن يكون وقت تسجيل الخروج قبل وقت تسجيل الدخول",
        },
    },
};
let AttendanceController = class AttendanceController {
    constructor() {
        // Calculate late minutes based on clock in time and expected time
        this.calculateLateMinutes = (clockIn, expectedTime) => {
            if (!clockIn)
                return 0;
            const [hours, minutes] = expectedTime.split(":").map(Number);
            const expectedDate = new Date(clockIn);
            expectedDate.setHours(hours, minutes, 0, 0);
            if (clockIn <= expectedDate)
                return 0;
            return Math.floor((clockIn.getTime() - expectedDate.getTime()) / (1000 * 60));
        };
        // Calculate overtime minutes based on clock out time and expected time
        this.calculateOverTimeMinutes = (clockOut, expectedTime) => {
            if (!clockOut)
                return 0;
            const [hours, minutes] = expectedTime.split(":").map(Number);
            const expectedDate = new Date(clockOut);
            expectedDate.setHours(hours, minutes, 0, 0);
            if (clockOut <= expectedDate)
                return 0;
            return Math.floor((clockOut.getTime() - expectedDate.getTime()) / (1000 * 60));
        };
        // Check for duplicate attendance records
        this.checkDuplicateAttendance = async (employeeId, date, excludeAttendanceId) => {
            // Create date without time component for comparison
            const compareDate = new Date(date);
            compareDate.setHours(0, 0, 0, 0);
            const nextDay = new Date(compareDate);
            nextDay.setDate(nextDay.getDate() + 1);
            const where = {
                employeeId,
                date: {
                    gte: compareDate,
                    lt: nextDay,
                },
            };
            if (excludeAttendanceId) {
                where.id = { not: excludeAttendanceId };
            }
            const count = await index_1.prismaService.prisma.attendance.count({ where });
            return count > 0;
        };
        this.createAttendance = async (req, res) => {
            var _a, _b, _c, _d, _e, _f;
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Verify employee exists
                const employee = await index_1.prismaService.prisma.employee.findUnique({
                    where: { id: data.employeeId },
                    include: {
                        jobInfo: {
                            include: {
                                workShift: {
                                    include: {
                                        times: true,
                                    },
                                },
                            },
                        },
                    },
                });
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.employeeNotFound, 404);
                }
                // Check for duplicate attendance record for the same day
                const hasDuplicate = await this.checkDuplicateAttendance(data.employeeId, data.date);
                if (hasDuplicate) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.duplicateAttendance, 400);
                }
                // Validate clockIn and clockOut if both are provided
                if (data.clockIn && data.clockOut && data.clockOut <= data.clockIn) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.clockOutBeforeClockIn, 400);
                }
                // Calculate late minutes if applicable
                let lateMinutes = data.lateMinutes || 0;
                if (data.clockIn &&
                    ((_b = (_a = employee.jobInfo) === null || _a === void 0 ? void 0 : _a.workShift) === null || _b === void 0 ? void 0 : _b.times) &&
                    employee.jobInfo.workShift.times.length > 0) {
                    const expectedClockIn = ((_c = employee.jobInfo.workShift.times[0]) === null || _c === void 0 ? void 0 : _c.timeFrom) || "00:00";
                    lateMinutes = this.calculateLateMinutes(data.clockIn, expectedClockIn);
                }
                // Calculate overtime minutes if applicable
                let overTimeMinutes = data.overTimeMinutes || 0;
                if (data.clockOut &&
                    ((_e = (_d = employee.jobInfo) === null || _d === void 0 ? void 0 : _d.workShift) === null || _e === void 0 ? void 0 : _e.times) &&
                    employee.jobInfo.workShift.times.length > 0) {
                    const lastShiftIndex = employee.jobInfo.workShift.times.length - 1;
                    const expectedClockOut = ((_f = employee.jobInfo.workShift.times[lastShiftIndex]) === null || _f === void 0 ? void 0 : _f.timeTo) || "00:00";
                    overTimeMinutes = this.calculateOverTimeMinutes(data.clockOut, expectedClockOut);
                }
                // Create attendance record
                const attendance = await index_1.prismaService.prisma.attendance.create({
                    data: {
                        employeeId: data.employeeId,
                        date: data.date,
                        clockIn: data.clockIn,
                        clockOut: data.clockOut,
                        absenceDays: data.absenceDays || 0,
                        absenceReason: data.absenceReason,
                        lateMinutes,
                        overTimeMinutes,
                        status: data.status,
                    },
                    include: {
                        employee: {
                            select: {
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                                branch: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, attendance, attendanceMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, attendanceMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateAttendance = async (req, res) => {
            var _a, _b, _c, _d, _e, _f, _g, _h;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing attendance record
                const attendance = await index_1.prismaService.prisma.attendance.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            include: {
                                jobInfo: {
                                    include: {
                                        workShift: {
                                            include: {
                                                times: true,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                });
                if (!attendance) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.attendanceNotFound, 404);
                }
                // Check for duplicate if date is being changed
                if (data.date &&
                    attendance.date.toDateString() !== new Date(data.date).toDateString()) {
                    const hasDuplicate = await this.checkDuplicateAttendance(attendance.employeeId, data.date, id);
                    if (hasDuplicate) {
                        throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.duplicateAttendance, 400);
                    }
                }
                // Validate clockIn and clockOut if both are provided
                const clockIn = data.clockIn || attendance.clockIn;
                const clockOut = data.clockOut || attendance.clockOut;
                if (clockIn && clockOut && clockOut <= clockIn) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.clockOutBeforeClockIn, 400);
                }
                // Calculate late minutes if clock-in is provided
                let lateMinutes = data.lateMinutes;
                if (data.clockIn !== undefined &&
                    ((_c = (_b = (_a = attendance.employee) === null || _a === void 0 ? void 0 : _a.jobInfo) === null || _b === void 0 ? void 0 : _b.workShift) === null || _c === void 0 ? void 0 : _c.times) &&
                    attendance.employee.jobInfo.workShift.times.length > 0) {
                    const expectedClockIn = ((_d = attendance.employee.jobInfo.workShift.times[0]) === null || _d === void 0 ? void 0 : _d.timeFrom) || "00:00";
                    lateMinutes = this.calculateLateMinutes(data.clockIn, expectedClockIn);
                }
                // Calculate overtime minutes if clock-out is provided
                let overTimeMinutes = data.overTimeMinutes;
                if (data.clockOut !== undefined &&
                    ((_g = (_f = (_e = attendance.employee) === null || _e === void 0 ? void 0 : _e.jobInfo) === null || _f === void 0 ? void 0 : _f.workShift) === null || _g === void 0 ? void 0 : _g.times) &&
                    attendance.employee.jobInfo.workShift.times.length > 0) {
                    const lastShiftIndex = attendance.employee.jobInfo.workShift.times.length - 1;
                    const expectedClockOut = ((_h = attendance.employee.jobInfo.workShift.times[lastShiftIndex]) === null || _h === void 0 ? void 0 : _h.timeTo) ||
                        "00:00";
                    overTimeMinutes = this.calculateOverTimeMinutes(data.clockOut, expectedClockOut);
                }
                // Update attendance record
                const updatedAttendance = await index_1.prismaService.prisma.attendance.update({
                    where: { id },
                    data: {
                        date: data.date,
                        clockIn: data.clockIn,
                        clockOut: data.clockOut,
                        absenceDays: data.absenceDays,
                        absenceReason: data.absenceReason,
                        lateMinutes,
                        overTimeMinutes,
                        status: data.status,
                    },
                    include: {
                        employee: {
                            select: {
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                                branch: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedAttendance, attendanceMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, attendanceMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        // Special endpoint just for updating clock times
        this.updateClockTime = async (req, res) => {
            var _a, _b, _c, _d, _e, _f, _g, _h;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing attendance record
                const attendance = await index_1.prismaService.prisma.attendance.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            include: {
                                jobInfo: {
                                    include: {
                                        workShift: {
                                            include: {
                                                times: true,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                });
                if (!attendance) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.attendanceNotFound, 404);
                }
                // Validate clockIn and clockOut if both are provided
                const clockIn = data.clockIn || attendance.clockIn;
                const clockOut = data.clockOut || attendance.clockOut;
                if (clockIn && clockOut && clockOut <= clockIn) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.clockOutBeforeClockIn, 400);
                }
                // Calculate late minutes if clock-in is provided
                let lateMinutes = attendance.lateMinutes;
                if (data.clockIn !== undefined &&
                    ((_c = (_b = (_a = attendance.employee) === null || _a === void 0 ? void 0 : _a.jobInfo) === null || _b === void 0 ? void 0 : _b.workShift) === null || _c === void 0 ? void 0 : _c.times) &&
                    attendance.employee.jobInfo.workShift.times.length > 0) {
                    const expectedClockIn = ((_d = attendance.employee.jobInfo.workShift.times[0]) === null || _d === void 0 ? void 0 : _d.timeFrom) || "00:00";
                    lateMinutes = this.calculateLateMinutes(data.clockIn, expectedClockIn);
                }
                // Calculate overtime minutes if clock-out is provided
                let overTimeMinutes = attendance.overTimeMinutes;
                if (data.clockOut !== undefined &&
                    ((_g = (_f = (_e = attendance.employee) === null || _e === void 0 ? void 0 : _e.jobInfo) === null || _f === void 0 ? void 0 : _f.workShift) === null || _g === void 0 ? void 0 : _g.times) &&
                    attendance.employee.jobInfo.workShift.times.length > 0) {
                    const lastShiftIndex = attendance.employee.jobInfo.workShift.times.length - 1;
                    const expectedClockOut = ((_h = attendance.employee.jobInfo.workShift.times[lastShiftIndex]) === null || _h === void 0 ? void 0 : _h.timeTo) ||
                        "00:00";
                    overTimeMinutes = this.calculateOverTimeMinutes(data.clockOut, expectedClockOut);
                }
                // Update only clock times and calculated minutes
                const updatedAttendance = await index_1.prismaService.prisma.attendance.update({
                    where: { id },
                    data: {
                        clockIn: data.clockIn,
                        clockOut: data.clockOut,
                        lateMinutes,
                        overTimeMinutes,
                        // Update status to PRESENT if clocking in
                        status: data.clockIn ? client_1.AttendanceStatus.PRESENT : attendance.status,
                    },
                    include: {
                        employee: {
                            select: {
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                                branch: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedAttendance, attendanceMessages.clockTimeUpdated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, attendanceMessages.errors.updateClockTimeFailed, 500, undefined, error);
                }
            }
        };
        this.deleteAttendance = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find attendance to ensure it exists
                const attendance = await index_1.prismaService.prisma.attendance.findUnique({
                    where: { id },
                });
                if (!attendance) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.attendanceNotFound, 404);
                }
                // Delete attendance
                await index_1.prismaService.prisma.attendance.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, attendanceMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, attendanceMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getAttendances = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { employeeId, search, branchId, departmentId, workShiftId, status, startDate, endDate, page, limit, } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {};
                // Direct filters
                if (employeeId)
                    where.employeeId = employeeId;
                if (status)
                    where.status = status;
                // Employee relationship filters
                if (branchId || departmentId || workShiftId || search) {
                    where.employee = {
                        AND: [],
                    };
                    if (branchId) {
                        where.employee.AND.push({ branchId: branchId });
                    }
                    if (departmentId) {
                        where.employee.AND.push({ departmentId: departmentId });
                    }
                    if (workShiftId) {
                        where.employee.AND.push({
                            jobInfo: {
                                workShiftId: workShiftId,
                            },
                        });
                    }
                    // Search in both employee name and absence reason
                    if (search) {
                        where.OR = [
                            {
                                employee: {
                                    name: {
                                        contains: search,
                                        mode: "insensitive",
                                    },
                                },
                            },
                            {
                                absenceReason: {
                                    contains: search,
                                    mode: "insensitive",
                                },
                            },
                        ];
                    }
                }
                // Date filtering
                if (startDate || endDate) {
                    where.date = {};
                    if (startDate) {
                        where.date.gte = new Date(startDate);
                    }
                    if (endDate) {
                        const endDateObj = new Date(endDate);
                        endDateObj.setHours(23, 59, 59, 999); // Set to end of day
                        where.date.lte = endDateObj;
                    }
                }
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.attendance.count({ where });
                // Fetch paginated attendances with all required related data
                const attendances = await index_1.prismaService.prisma.attendance.findMany({
                    where,
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                                branch: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                                jobInfo: {
                                    select: {
                                        workShift: {
                                            select: {
                                                id: true,
                                                name: true,
                                                times: {
                                                    select: {
                                                        timeFrom: true,
                                                        timeTo: true,
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    orderBy: {
                        date: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Format response data to match the required fields
                const formattedAttendances = attendances.map((attendance) => {
                    var _a, _b, _c, _d, _e, _f;
                    const workShift = (_a = attendance.employee.jobInfo) === null || _a === void 0 ? void 0 : _a.workShift;
                    const workShiftTiming = (_b = workShift === null || workShift === void 0 ? void 0 : workShift.times) === null || _b === void 0 ? void 0 : _b.map((time) => `${time.timeFrom} - ${time.timeTo}`).join(", ");
                    return {
                        id: attendance.id,
                        date: attendance.date,
                        employeeName: attendance.employee.name,
                        employeeId: attendance.employee.employeeId,
                        departmentName: ((_c = attendance.employee.department) === null || _c === void 0 ? void 0 : _c.name) || null,
                        departmentId: ((_d = attendance.employee.department) === null || _d === void 0 ? void 0 : _d.id) || null,
                        branch: ((_e = attendance.employee.branch) === null || _e === void 0 ? void 0 : _e.name) || null,
                        branchId: ((_f = attendance.employee.branch) === null || _f === void 0 ? void 0 : _f.id) || null,
                        workingShift: workShift === null || workShift === void 0 ? void 0 : workShift.name,
                        workingShiftId: workShift === null || workShift === void 0 ? void 0 : workShift.id,
                        workingShiftTiming: workShiftTiming,
                        clockIn: attendance.clockIn,
                        clockOut: attendance.clockOut,
                        absenceDays: attendance.absenceDays,
                        absenceReason: attendance.absenceReason,
                        lateMinutes: attendance.lateMinutes,
                        overTimeMinutes: attendance.overTimeMinutes,
                        status: attendance.status,
                        createdAt: attendance.createdAt,
                        updatedAt: attendance.updatedAt,
                    };
                });
                // Format response with pagination
                const response = {
                    items: formattedAttendances,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, attendanceMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, attendanceMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getAttendanceById = async (req, res) => {
            var _a, _b, _c, _d, _e, _f;
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                const attendance = await index_1.prismaService.prisma.attendance.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                                branch: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                                jobInfo: {
                                    select: {
                                        workShift: {
                                            select: {
                                                id: true,
                                                name: true,
                                                times: {
                                                    select: {
                                                        timeFrom: true,
                                                        timeTo: true,
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                });
                if (!attendance) {
                    throw new ApplicationError_1.ApplicationError(attendanceMessages.errors.attendanceNotFound, 404);
                }
                // Format response with all required fields
                const workShift = (_a = attendance.employee.jobInfo) === null || _a === void 0 ? void 0 : _a.workShift;
                const workShiftTiming = (_b = workShift === null || workShift === void 0 ? void 0 : workShift.times) === null || _b === void 0 ? void 0 : _b.map((time) => `${time.timeFrom} - ${time.timeTo}`).join(", ");
                const formattedAttendance = {
                    id: attendance.id,
                    date: attendance.date,
                    employeeName: attendance.employee.name,
                    employeeId: attendance.employee.employeeId,
                    departmentName: ((_c = attendance.employee.department) === null || _c === void 0 ? void 0 : _c.name) || null,
                    departmentId: ((_d = attendance.employee.department) === null || _d === void 0 ? void 0 : _d.id) || null,
                    branch: ((_e = attendance.employee.branch) === null || _e === void 0 ? void 0 : _e.name) || null,
                    branchId: ((_f = attendance.employee.branch) === null || _f === void 0 ? void 0 : _f.id) || null,
                    workingShift: workShift === null || workShift === void 0 ? void 0 : workShift.name,
                    workingShiftId: workShift === null || workShift === void 0 ? void 0 : workShift.id,
                    workingShiftTiming: workShiftTiming,
                    clockIn: attendance.clockIn,
                    clockOut: attendance.clockOut,
                    absenceDays: attendance.absenceDays,
                    absenceReason: attendance.absenceReason,
                    lateMinutes: attendance.lateMinutes,
                    overTimeMinutes: attendance.overTimeMinutes,
                    status: attendance.status,
                    createdAt: attendance.createdAt,
                    updatedAt: attendance.updatedAt,
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedAttendance, attendanceMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, attendanceMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.AttendanceController = AttendanceController;
exports.AttendanceController = AttendanceController = __decorate([
    (0, tsyringe_1.injectable)()
], AttendanceController);
//# sourceMappingURL=attendance.controller.js.map