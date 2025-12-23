"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintAttendanceController = void 0;
const tsyringe_1 = require("tsyringe");
const XLSX = __importStar(require("xlsx"));
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const date_fns_1 = require("date-fns");
const fingerprintMessages = {
    uploaded: {
        en: "Fingerprint attendance data uploaded and processed successfully",
        ar: "تم تحميل ومعالجة بيانات الحضور بالبصمة بنجاح",
    },
    retrieved: {
        en: "Fingerprint attendance report retrieved successfully",
        ar: "تم استرجاع تقرير الحضور بالبصمة بنجاح",
    },
    listed: {
        en: "Fingerprint attendance reports listed successfully",
        ar: "تم سرد تقارير الحضور بالبصمة بنجاح",
    },
    errors: {
        invalidFile: {
            en: "Invalid Excel file format. Expected columns not found",
            ar: "تنسيق ملف Excel غير صالح. لم يتم العثور على الأعمدة المتوقعة",
        },
        missingProcessingDate: {
            en: "Processing date is required",
            ar: "تاريخ المعالجة مطلوب",
        },
        invalidProcessingDate: {
            en: "Invalid processing date format",
            ar: "تنسيق تاريخ المعالجة غير صالح",
        },
        processingFailed: {
            en: "Failed to process fingerprint data",
            ar: "فشل في معالجة بيانات البصمة",
        },
        retrieveFailed: {
            en: "Failed to retrieve fingerprint attendance report",
            ar: "فشل في استرجاع تقرير الحضور بالبصمة",
        },
        listFailed: {
            en: "Failed to list fingerprint attendance reports",
            ar: "فشل في سرد تقارير الحضور بالبصمة",
        },
        noSettings: {
            en: "Fingerprint settings not found",
            ar: "لم يتم العثور على إعدادات البصمة",
        },
    },
};
let FingerprintAttendanceController = class FingerprintAttendanceController {
    constructor() {
        /**
         * Upload and process fingerprint attendance Excel file
         */
        this.uploadAndProcess = async (req, res) => {
            var _a, _b, _c, _d;
            const lang = res.locals.lang || "en";
            const processedBy = res.locals.userId; // Assuming userId is set in auth middleware
            console.log(`[FINGERPRINT] Starting process: ${new Date().toISOString()}`);
            console.log(`[FINGERPRINT] User ID: ${processedBy}`);
            try {
                // 1. Validate the request
                if (!req.file) {
                    console.log(`[FINGERPRINT] Error: No file uploaded`);
                    throw new ApplicationError_1.ApplicationError({
                        en: "Excel file is required",
                        ar: "ملف Excel مطلوب",
                    }, 400);
                }
                console.log(`[FINGERPRINT] File received: ${req.file.originalname}, size: ${req.file.size} bytes`);
                const { processingMonth } = req.body;
                console.log(`[FINGERPRINT] Processing month: ${processingMonth || "not specified"}`);
                if (!processingMonth) {
                    console.log(`[FINGERPRINT] Error: Missing processing month`);
                    throw new ApplicationError_1.ApplicationError({
                        en: "Processing month is required",
                        ar: "شهر المعالجة مطلوب",
                    }, 400);
                }
                // Parse the processing month (expected format: YYYY-MM)
                const parsedProcessingMonth = (0, date_fns_1.parse)(processingMonth + "-01", "yyyy-MM-dd", new Date());
                if (!(0, date_fns_1.isValid)(parsedProcessingMonth)) {
                    console.log(`[FINGERPRINT] Error: Invalid processing month format: ${processingMonth}`);
                    throw new ApplicationError_1.ApplicationError({
                        en: "Invalid processing month format",
                        ar: "تنسيق شهر المعالجة غير صالح",
                    }, 400);
                }
                console.log(`[FINGERPRINT] Parsed processing month: ${(0, date_fns_1.format)(parsedProcessingMonth, "yyyy-MM")}`);
                // Create the first and last day of the month for filtering
                const firstDayOfMonth = new Date(parsedProcessingMonth.getFullYear(), parsedProcessingMonth.getMonth(), 1);
                const lastDayOfMonth = new Date(parsedProcessingMonth.getFullYear(), parsedProcessingMonth.getMonth() + 1, 0);
                console.log(`[FINGERPRINT] Processing date range: ${(0, date_fns_1.format)(firstDayOfMonth, "yyyy-MM-dd")} to ${(0, date_fns_1.format)(lastDayOfMonth, "yyyy-MM-dd")}`);
                // 2. Read and parse the Excel file
                console.log(`[FINGERPRINT] Reading Excel file...`);
                const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
                const worksheet = workbook.Sheets[workbook.SheetNames[0]];
                console.log(`[FINGERPRINT] Worksheet name: ${workbook.SheetNames[0]}`);
                // 3. Validate Excel structure (Check for required columns)
                if (!worksheet["C1"] || !worksheet["D1"]) {
                    console.log(`[FINGERPRINT] Error: Invalid Excel structure. Missing required columns C1 or D1`);
                    throw new ApplicationError_1.ApplicationError(fingerprintMessages.errors.invalidFile, 400);
                }
                // 4. Extract and clean the data (Column C - fingerprintId, Column D - date/time)
                console.log(`[FINGERPRINT] Extracting data from Excel...`);
                const rawData = XLSX.utils.sheet_to_json(worksheet, {
                    header: "A",
                });
                console.log(`[FINGERPRINT] Raw data rows count: ${rawData.length}`);
                const excelRecords = [];
                for (const row of rawData) {
                    if (row["C"] && row["D"]) {
                        const fingerprintId = String(row["C"]).trim();
                        // Clean the date string by removing any non-date characters
                        let dateStr = String(row["D"]).trim();
                        // Keep only numbers, slashes, colons, and spaces (date format characters)
                        dateStr = dateStr.replace(/[^0-9\/: -]/g, "").trim();
                        // Log the original and cleaned date strings for debugging
                        console.log(`[FINGERPRINT] Original date: "${String(row["D"]).trim()}", Cleaned: "${dateStr}"`);
                        // Parse the date (handling various formats)
                        let timestamp = null;
                        // Try different date formats
                        const formats = [
                            "dd/MM/yyyy HH:mm:ss",
                            "MM/dd/yyyy HH:mm:ss",
                            "yyyy-MM-dd HH:mm:ss",
                            "dd-MM-yyyy HH:mm:ss",
                        ];
                        for (const fmt of formats) {
                            const parsedDate = (0, date_fns_1.parse)(dateStr, fmt, new Date());
                            if ((0, date_fns_1.isValid)(parsedDate)) {
                                // Check if we need to adjust the time (AM/PM correction)
                                const hour = parsedDate.getHours();
                                // Apply business rules for time interpretation:
                                // For hours 1-6, assume PM (13:00-18:00)
                                // For hours 7-11, assume AM (07:00-11:00)
                                // For hour 12, assume PM (12:00)
                                if (hour >= 1 && hour <= 6) {
                                    // Adjust afternoon hours (add 12 hours)
                                    parsedDate.setHours(hour + 12);
                                    console.log(`[FINGERPRINT] Adjusted time from ${hour}:${parsedDate.getMinutes()} to ${hour + 12}:${parsedDate.getMinutes()} (assuming PM)`);
                                }
                                else if (hour >= 7 && hour <= 11) {
                                    // Keep morning hours as AM (no adjustment needed)
                                    console.log(`[FINGERPRINT] Keeping time as ${hour}:${parsedDate.getMinutes()} (assuming AM)`);
                                }
                                else if (hour >= 13 && hour <= 23) {
                                    // These are already in 24-hour format, no adjustment needed
                                    console.log(`[FINGERPRINT] Time already in 24-hour format: ${hour}:${parsedDate.getMinutes()}`);
                                }
                                else {
                                    // Hour is 0 or 12
                                    console.log(`[FINGERPRINT] Hour ${hour} needs no adjustment`);
                                }
                                timestamp = parsedDate;
                                console.log(`[FINGERPRINT] Successfully parsed date using format: ${fmt}, final time: ${(0, date_fns_1.format)(parsedDate, "yyyy-MM-dd HH:mm:ss")}`);
                                break;
                            }
                        }
                        if (timestamp && (0, date_fns_1.isValid)(timestamp)) {
                            excelRecords.push({ fingerprintId, timestamp });
                        }
                        else {
                            console.log(`[FINGERPRINT] Warning: Could not parse date string: "${dateStr}" for fingerprintId: ${fingerprintId}`);
                            // Add additional debug info for troubleshooting
                            console.log(`[FINGERPRINT] Debug - Date string length: ${dateStr.length}, characters:`);
                            for (let i = 0; i < dateStr.length; i++) {
                                console.log(`  Position ${i}: '${dateStr[i]}' (char code: ${dateStr.charCodeAt(i)})`);
                            }
                        }
                    }
                }
                console.log(`[FINGERPRINT] Valid records extracted: ${excelRecords.length}`);
                if (excelRecords.length === 0) {
                    console.log(`[FINGERPRINT] Warning: No valid records found in the Excel file`);
                }
                // 5. Filter records by processing month
                console.log(`[FINGERPRINT] Filtering records for month: ${(0, date_fns_1.format)(parsedProcessingMonth, "yyyy-MM")}`);
                const recordsForProcessingMonth = excelRecords.filter((record) => {
                    return (record.timestamp.getMonth() === parsedProcessingMonth.getMonth() &&
                        record.timestamp.getFullYear() === parsedProcessingMonth.getFullYear());
                });
                const excludedRecordsCount = excelRecords.length - recordsForProcessingMonth.length;
                console.log(`[FINGERPRINT] Records for processing month: ${recordsForProcessingMonth.length}`);
                console.log(`[FINGERPRINT] Records excluded due to month mismatch: ${excludedRecordsCount}`);
                if (recordsForProcessingMonth.length === 0) {
                    console.log(`[FINGERPRINT] Warning: No records found for the specified processing month`);
                }
                // 6. Get fingerprint settings
                console.log(`[FINGERPRINT] Fetching fingerprint settings...`);
                const fingerprintSettings = await index_1.prismaService.prisma.fingerprintSettings.findFirst({
                    where: { isActive: true },
                    include: {
                        deductions: true,
                    },
                });
                if (!fingerprintSettings) {
                    console.log(`[FINGERPRINT] Error: No active fingerprint settings found`);
                    throw new ApplicationError_1.ApplicationError(fingerprintMessages.errors.noSettings, 404);
                }
                console.log(`[FINGERPRINT] Fingerprint settings found. Allowance time: ${fingerprintSettings.allowanceTimeMinutes} minutes`);
                console.log(`[FINGERPRINT] Deduction tiers: ${fingerprintSettings.deductions.length}`);
                // 7. Group records by fingerprintId
                console.log(`[FINGERPRINT] Grouping records by fingerprintId...`);
                const employeeRecords = new Map();
                for (const record of recordsForProcessingMonth) {
                    if (!employeeRecords.has(record.fingerprintId)) {
                        employeeRecords.set(record.fingerprintId, []);
                    }
                    (_a = employeeRecords.get(record.fingerprintId)) === null || _a === void 0 ? void 0 : _a.push(record.timestamp);
                }
                console.log(`[FINGERPRINT] Unique fingerprintIds found: ${employeeRecords.size}`);
                // 8. Process each employee
                console.log(`[FINGERPRINT] Processing employees...`);
                const processedEmployees = [];
                let employeesSkippedCount = 0;
                let employeesNotFoundCount = 0;
                let employeesNotLateCount = 0;
                let employeeIndex = 0;
                for (const [fingerprintId, timestamps] of employeeRecords.entries()) {
                    employeeIndex++;
                    console.log(`[FINGERPRINT] Processing employee ${employeeIndex}/${employeeRecords.size} with fingerprintId: ${fingerprintId}`);
                    // Sort timestamps to find clock-in time (first record of the day)
                    timestamps.sort((a, b) => a.getTime() - b.getTime());
                    const actualClockIn = timestamps[0];
                    console.log(`[FINGERPRINT] Actual clock-in time: ${(0, date_fns_1.format)(actualClockIn, "yyyy-MM-dd HH:mm:ss")}`);
                    // Find employee by fingerprint ID
                    const employee = await index_1.prismaService.prisma.employee.findFirst({
                        where: {
                            jobInfo: {
                                fingerprintId: fingerprintId,
                            },
                            isDeleted: false,
                            isActive: true,
                        },
                        include: {
                            jobInfo: true,
                        },
                    });
                    if (!employee) {
                        console.log(`[FINGERPRINT] Warning: No matching employee found for fingerprintId: ${fingerprintId}`);
                        employeesNotFoundCount++;
                        continue;
                    }
                    console.log(`[FINGERPRINT] Found employee: ${employee.name} (ID: ${employee.id})`);
                    if (!employee.jobInfo || !employee.jobInfo.clockIn) {
                        console.log(`[FINGERPRINT] Warning: Employee ${employee.name} has no job info or clock-in time`);
                        employeesNotFoundCount++;
                        continue;
                    }
                    // Check if employee already has a salary record for this month
                    const existingSalary = await index_1.prismaService.prisma.salary.findFirst({
                        where: {
                            employeeId: employee.id,
                            month: {
                                gte: new Date(parsedProcessingMonth.getFullYear(), parsedProcessingMonth.getMonth(), 1),
                                lt: new Date(parsedProcessingMonth.getFullYear(), parsedProcessingMonth.getMonth() + 1, 1),
                            },
                        },
                    });
                    if (existingSalary) {
                        console.log(`[FINGERPRINT] Employee ${employee.name} has existing salary record: ${existingSalary.id}`);
                        // Skip if employee is already processed for fingerprint for this month
                        if (existingSalary.fingerprintProcessed) {
                            console.log(`[FINGERPRINT] Skipping employee ${employee.name} - already processed for this month`);
                            employeesSkippedCount++;
                            continue;
                        }
                    }
                    else {
                        console.log(`[FINGERPRINT] Employee ${employee.name} has no existing salary record for this month`);
                    }
                    // Parse scheduled clock-in time
                    const [hours, minutes] = employee.jobInfo.clockIn
                        .split(":")
                        .map(Number);
                    const scheduledClockIn = new Date(actualClockIn.getFullYear(), actualClockIn.getMonth(), actualClockIn.getDate(), hours, minutes);
                    console.log(`[FINGERPRINT] Scheduled clock-in: ${(0, date_fns_1.format)(scheduledClockIn, "yyyy-MM-dd HH:mm:ss")}`);
                    // Calculate minutes late
                    const minutesLate = (0, date_fns_1.differenceInMinutes)(actualClockIn, scheduledClockIn);
                    console.log(`[FINGERPRINT] Minutes late: ${minutesLate}`);
                    // Skip if employee is not late
                    if (minutesLate <= 0) {
                        console.log(`[FINGERPRINT] Employee ${employee.name} is not late, skipping`);
                        employeesNotLateCount++;
                        continue;
                    }
                    // Check if employee is exempt from fingerprint deductions
                    const exemptEmployee = await index_1.prismaService.prisma.fingerprintExcludedEmployee.findFirst({
                        where: {
                            employeeId: employee.id,
                            isActive: true,
                        },
                    });
                    const wasExempt = !!exemptEmployee;
                    const exemptionReason = (exemptEmployee === null || exemptEmployee === void 0 ? void 0 : exemptEmployee.reason) || undefined;
                    if (wasExempt) {
                        console.log(`[FINGERPRINT] Employee ${employee.name} is exempt from deductions. Reason: ${exemptionReason || "Not specified"}`);
                    }
                    // Check if lateness is within allowance time
                    const withinAllowance = minutesLate <= fingerprintSettings.allowanceTimeMinutes;
                    if (withinAllowance) {
                        console.log(`[FINGERPRINT] Employee ${employee.name} is within allowance time (${fingerprintSettings.allowanceTimeMinutes} minutes)`);
                    }
                    // Skip deduction if exempt or within allowance
                    if (wasExempt || withinAllowance) {
                        console.log(`[FINGERPRINT] Adding ${employee.name} to processed employees with no deduction`);
                        processedEmployees.push({
                            employeeId: employee.id,
                            fingerprintId,
                            name: employee.name || "",
                            actualClockIn,
                            scheduledClockIn,
                            minutesLate,
                            salaryId: existingSalary === null || existingSalary === void 0 ? void 0 : existingSalary.id,
                            currentSalary: (existingSalary === null || existingSalary === void 0 ? void 0 : existingSalary.salary)
                                ? Number(existingSalary.salary)
                                : employee.jobInfo.salary
                                    ? Number(employee.jobInfo.salary)
                                    : 0,
                            wasExempt,
                            exemptionReason,
                            withinAllowance,
                            occurrenceNumber: 0,
                            deductionPercentage: 0,
                            deductionAmount: 0,
                        });
                        continue;
                    }
                    // Get current occurrence number
                    console.log(`[FINGERPRINT] Checking previous deductions for ${employee.name} in ${(0, date_fns_1.format)(parsedProcessingMonth, "yyyy-MM")}`);
                    const previousDeductions = await index_1.prismaService.prisma.fingerprintDeductionDetail.count({
                        where: {
                            employeeId: employee.id,
                            report: {
                                processingMonth: {
                                    gte: new Date(parsedProcessingMonth.getFullYear(), parsedProcessingMonth.getMonth(), 1),
                                    lt: new Date(parsedProcessingMonth.getFullYear(), parsedProcessingMonth.getMonth() + 1, 1),
                                },
                            },
                            wasExempt: false,
                            withinAllowance: false,
                        },
                    });
                    // Current occurrence (1-based)
                    const occurrenceNumber = previousDeductions + 1;
                    console.log(`[FINGERPRINT] Previous deductions: ${previousDeductions}, current occurrence: ${occurrenceNumber}`);
                    // Find applicable deduction tier
                    console.log(`[FINGERPRINT] Finding applicable deduction tier for ${minutesLate} minutes late, occurrence ${occurrenceNumber}`);
                    const deductionTier = fingerprintSettings.deductions
                        .filter((d) => minutesLate >= d.delayingTimeMinutes)
                        .find((d) => d.occurrence === Math.min(occurrenceNumber, 4)); // Cap at 4th occurrence
                    if (!deductionTier) {
                        console.log(`[FINGERPRINT] No applicable deduction tier found for ${employee.name}`);
                        continue;
                    }
                    console.log(`[FINGERPRINT] Found deduction tier: ${deductionTier.deductionPercentage}% for ${deductionTier.delayingTimeMinutes}+ minutes late, occurrence ${deductionTier.occurrence}`);
                    // Calculate deduction amount
                    const salary = (existingSalary === null || existingSalary === void 0 ? void 0 : existingSalary.salary)
                        ? Number(existingSalary.salary)
                        : employee.jobInfo.salary
                            ? Number(employee.jobInfo.salary)
                            : 0;
                    const deductionPercentage = Number(deductionTier.deductionPercentage);
                    const deductionAmount = (salary * deductionPercentage) / 100;
                    console.log(`[FINGERPRINT] Calculated deduction for ${employee.name}: ${deductionAmount} (${deductionPercentage}% of ${salary})`);
                    processedEmployees.push({
                        employeeId: employee.id,
                        fingerprintId,
                        name: employee.name || "",
                        actualClockIn,
                        scheduledClockIn,
                        minutesLate,
                        salaryId: existingSalary === null || existingSalary === void 0 ? void 0 : existingSalary.id,
                        currentSalary: salary,
                        wasExempt,
                        exemptionReason,
                        withinAllowance,
                        occurrenceNumber,
                        deductionPercentage,
                        deductionAmount,
                    });
                }
                console.log(`[FINGERPRINT] Employee processing complete:`);
                console.log(`[FINGERPRINT] - Total processed: ${processedEmployees.length}`);
                console.log(`[FINGERPRINT] - Skipped (already processed): ${employeesSkippedCount}`);
                console.log(`[FINGERPRINT] - Not found or no clock-in: ${employeesNotFoundCount}`);
                console.log(`[FINGERPRINT] - Not late: ${employeesNotLateCount}`);
                // 9. Create attendance report
                console.log(`[FINGERPRINT] Creating attendance report...`);
                const totalDeductionAmount = processedEmployees.reduce((sum, emp) => sum + emp.deductionAmount, 0);
                const employeesWithDeductions = processedEmployees.filter((emp) => emp.deductionAmount > 0).length;
                console.log(`[FINGERPRINT] Total deduction amount: ${totalDeductionAmount}`);
                console.log(`[FINGERPRINT] Employees with deductions: ${employeesWithDeductions}`);
                const report = await index_1.prismaService.prisma.fingerprintAttendanceReport.create({
                    data: {
                        processingDate: firstDayOfMonth,
                        processedBy,
                        fileName: req.file.originalname,
                        totalRecordsProcessed: recordsForProcessingMonth.length,
                        recordsExcluded: excludedRecordsCount,
                        employeesProcessed: processedEmployees.length,
                        employeesWithDeductions,
                        employeesSkipped: employeesSkippedCount,
                        processingMonth: parsedProcessingMonth,
                        totalDeductionAmount,
                        status: "COMPLETED",
                        // New fields for attendance tracking
                        attendanceRecordsCreated: 0,
                        attendanceRecordsUpdated: 0,
                    },
                });
                console.log(`[FINGERPRINT] Report created with ID: ${report.id}`);
                // 10. Create deduction details and update salary records
                console.log(`[FINGERPRINT] Creating deduction details and updating salary records...`);
                const deductionDetails = [];
                for (const emp of processedEmployees) {
                    // Create deduction detail record
                    console.log(`[FINGERPRINT] Creating deduction detail for employee: ${emp.name}`);
                    const detail = await index_1.prismaService.prisma.fingerprintDeductionDetail.create({
                        data: {
                            employeeId: emp.employeeId,
                            fingerprintId: emp.fingerprintId,
                            actualClockIn: emp.actualClockIn,
                            scheduledClockIn: emp.scheduledClockIn,
                            minutesLate: emp.minutesLate,
                            occurrenceNumber: emp.occurrenceNumber,
                            deductionPercentage: emp.deductionPercentage,
                            deductionAmount: emp.deductionAmount,
                            wasExempt: emp.wasExempt,
                            exemptionReason: emp.exemptionReason,
                            withinAllowance: emp.withinAllowance,
                            reportId: report.id,
                        },
                    });
                    deductionDetails.push(detail);
                    console.log(`[FINGERPRINT] Deduction detail created with ID: ${detail.id}`);
                    // Update or create salary record (regardless of deduction amount)
                    if (emp.salaryId) {
                        // Update existing salary record
                        console.log(`[FINGERPRINT] Updating existing salary record: ${emp.salaryId} for employee: ${emp.name}`);
                        await index_1.prismaService.prisma.salary.update({
                            where: { id: emp.salaryId },
                            data: {
                                fingerprintProcessed: true,
                                fingerprintDeduction: emp.deductionAmount > 0
                                    ? {
                                        increment: emp.deductionAmount,
                                    }
                                    : undefined,
                                lastProcessingReportId: report.id,
                            },
                        });
                        if (emp.deductionAmount > 0) {
                            console.log(`[FINGERPRINT] Salary record updated, added deduction: ${emp.deductionAmount}`);
                        }
                        else {
                            console.log(`[FINGERPRINT] Salary record updated, no deduction needed`);
                        }
                    }
                    else {
                        // Get employee details for creating salary record
                        console.log(`[FINGERPRINT] Getting employee details to create salary record for: ${emp.name}`);
                        const employeeWithDetails = await index_1.prismaService.prisma.employee.findUnique({
                            where: { id: emp.employeeId },
                            include: {
                                jobInfo: {
                                    include: {
                                        contractType: true,
                                    },
                                },
                            },
                        });
                        if (employeeWithDetails && employeeWithDetails.jobInfo) {
                            console.log(`[FINGERPRINT] Creating new salary record for employee: ${emp.name}`);
                            // Create data object for salary creation
                            const salaryData = {
                                employeeId: emp.employeeId,
                                employeeName: employeeWithDetails.name,
                                salary: employeeWithDetails.jobInfo.salary,
                                contractType: ((_b = employeeWithDetails.jobInfo.contractType) === null || _b === void 0 ? void 0 : _b.name) || null,
                                month: parsedProcessingMonth, // Set to first day of month
                                fingerprintProcessed: true,
                                fingerprintDeduction: emp.deductionAmount,
                                lastProcessingReportId: report.id,
                            };
                            // Only add payment method if it exists
                            if (employeeWithDetails.jobInfo.paymentMethod) {
                                salaryData.paymentMethod =
                                    employeeWithDetails.jobInfo.paymentMethod;
                            }
                            // Only add IBAN if it exists
                            if (employeeWithDetails.iban) {
                                salaryData.iban = employeeWithDetails.iban;
                            }
                            // Create new salary record
                            const newSalary = await index_1.prismaService.prisma.salary.create({
                                data: salaryData,
                            });
                            console.log(`[FINGERPRINT] New salary record created with ID: ${newSalary.id}`);
                        }
                        else {
                            console.log(`[FINGERPRINT] Warning: Could not find employee details for salary creation: ${emp.employeeId}`);
                        }
                    }
                }
                console.log(`[FINGERPRINT] Processing complete. Created ${deductionDetails.length} deduction details`);
                // NEW CODE: Process attendance records
                console.log(`[FINGERPRINT] Starting attendance record processing...`);
                let attendanceRecordsCreated = 0;
                let attendanceRecordsUpdated = 0;
                try {
                    // Group records by employee ID and date
                    console.log(`[FINGERPRINT] Organizing records by employee and date...`);
                    // Create a data structure to organize records by employee and date
                    // Map of employeeId -> Map of dateString -> { timestamps }
                    const attendanceMap = new Map();
                    // First, build a map of fingerprintId to employeeId for quick lookups
                    const fingerprintToEmployeeMap = new Map();
                    // Find all employees with fingerprint IDs
                    const employeesWithFingerprints = await index_1.prismaService.prisma.employee.findMany({
                        where: {
                            jobInfo: {
                                fingerprintId: { not: null },
                            },
                            isDeleted: false,
                            isActive: true,
                        },
                        select: {
                            id: true,
                            jobInfo: {
                                select: {
                                    fingerprintId: true,
                                },
                            },
                        },
                    });
                    // Build the fingerprint-to-employee lookup map
                    for (const emp of employeesWithFingerprints) {
                        if ((_c = emp.jobInfo) === null || _c === void 0 ? void 0 : _c.fingerprintId) {
                            fingerprintToEmployeeMap.set(emp.jobInfo.fingerprintId, emp.id);
                        }
                    }
                    console.log(`[FINGERPRINT] Found ${fingerprintToEmployeeMap.size} employee-fingerprint mappings`);
                    // Now process all records and organize by employee and date
                    for (const record of recordsForProcessingMonth) {
                        // Get employee ID from fingerprint ID
                        const employeeId = fingerprintToEmployeeMap.get(record.fingerprintId);
                        // Skip if no matching employee
                        if (!employeeId)
                            continue;
                        // Get date string in format YYYY-MM-DD
                        const dateKey = (0, date_fns_1.format)(record.timestamp, "yyyy-MM-dd");
                        // Initialize employee map if not exists
                        if (!attendanceMap.has(employeeId)) {
                            attendanceMap.set(employeeId, new Map());
                        }
                        // Initialize date map if not exists
                        const employeeDates = attendanceMap.get(employeeId);
                        if (!employeeDates.has(dateKey)) {
                            employeeDates.set(dateKey, { timestamps: [] });
                        }
                        // Add timestamp to the list
                        employeeDates.get(dateKey).timestamps.push(record.timestamp);
                    }
                    console.log(`[FINGERPRINT] Organized attendance data for ${attendanceMap.size} employees`);
                    // Import required date-fns functions
                    const { startOfDay, endOfDay } = require("date-fns");
                    // Process each employee's attendance records
                    for (const [employeeId, dateMaps] of attendanceMap.entries()) {
                        console.log(`[FINGERPRINT] Processing attendance for employee ${employeeId} (${dateMaps.size} days)`);
                        for (const [dateKey, data] of dateMaps.entries()) {
                            if (data.timestamps.length === 0)
                                continue;
                            // Sort timestamps chronologically
                            data.timestamps.sort((a, b) => a.getTime() - b.getTime());
                            // First timestamp is clock-in
                            const clockIn = data.timestamps[0];
                            // Last timestamp is clock-out (if different from clock-in)
                            let clockOut = null;
                            if (data.timestamps.length > 1) {
                                clockOut = data.timestamps[data.timestamps.length - 1];
                                // Only use clockOut if it's different from clockIn
                                if (clockOut.getTime() === clockIn.getTime()) {
                                    clockOut = null;
                                }
                            }
                            // Parse the date from dateKey
                            const attendanceDate = (0, date_fns_1.parse)(dateKey, "yyyy-MM-dd", new Date());
                            // Get employee's scheduled clock-in time to calculate lateness
                            const employee = await index_1.prismaService.prisma.employee.findUnique({
                                where: { id: employeeId },
                                include: {
                                    jobInfo: true,
                                },
                            });
                            let lateMinutes = 0;
                            if ((_d = employee === null || employee === void 0 ? void 0 : employee.jobInfo) === null || _d === void 0 ? void 0 : _d.clockIn) {
                                const [hours, minutes] = employee.jobInfo.clockIn
                                    .split(":")
                                    .map(Number);
                                const scheduledClockIn = new Date(clockIn.getFullYear(), clockIn.getMonth(), clockIn.getDate(), hours, minutes);
                                // Calculate minutes late (max with 0 to avoid negative values)
                                lateMinutes = Math.max(0, (0, date_fns_1.differenceInMinutes)(clockIn, scheduledClockIn));
                            }
                            console.log(`[FINGERPRINT] Employee ${employeeId} on ${dateKey}: ` +
                                `Clock-in: ${(0, date_fns_1.format)(clockIn, "HH:mm:ss")}, ` +
                                `Clock-out: ${clockOut ? (0, date_fns_1.format)(clockOut, "HH:mm:ss") : "N/A"}, ` +
                                `Late: ${lateMinutes} minutes`);
                            // Check if attendance record already exists for this employee and date
                            const existingAttendance = await index_1.prismaService.prisma.attendance.findFirst({
                                where: {
                                    employeeId,
                                    date: {
                                        gte: startOfDay(attendanceDate),
                                        lt: endOfDay(attendanceDate),
                                    },
                                },
                            });
                            if (existingAttendance) {
                                // Update existing attendance record
                                await index_1.prismaService.prisma.attendance.update({
                                    where: { id: existingAttendance.id },
                                    data: {
                                        clockIn,
                                        clockOut: clockOut || undefined,
                                        lateMinutes,
                                        status: "PRESENT",
                                    },
                                });
                                attendanceRecordsUpdated++;
                                console.log(`[FINGERPRINT] Updated attendance record ${existingAttendance.id}`);
                            }
                            else {
                                // Create new attendance record
                                const newAttendance = await index_1.prismaService.prisma.attendance.create({
                                    data: {
                                        employeeId,
                                        date: attendanceDate,
                                        clockIn,
                                        clockOut: clockOut || undefined,
                                        lateMinutes,
                                        status: "PRESENT",
                                    },
                                });
                                attendanceRecordsCreated++;
                                console.log(`[FINGERPRINT] Created new attendance record ${newAttendance.id}`);
                            }
                        }
                    }
                    // Update the report with attendance statistics
                    await index_1.prismaService.prisma.fingerprintAttendanceReport.update({
                        where: { id: report.id },
                        data: {
                            attendanceRecordsCreated,
                            attendanceRecordsUpdated,
                        },
                    });
                    console.log(`[FINGERPRINT] Attendance processing complete:`);
                    console.log(`[FINGERPRINT] - Records created: ${attendanceRecordsCreated}`);
                    console.log(`[FINGERPRINT] - Records updated: ${attendanceRecordsUpdated}`);
                }
                catch (attendanceError) {
                    // Log error but don't fail the entire process
                    console.error(`[FINGERPRINT] Error processing attendance records:`, attendanceError);
                    console.log(`[FINGERPRINT] Continuing with response despite attendance processing error`);
                    // Track error in report
                    try {
                        await index_1.prismaService.prisma.fingerprintAttendanceReport.update({
                            where: { id: report.id },
                            data: {
                                attendanceProcessingError: String(attendanceError),
                            },
                        });
                    }
                    catch (reportUpdateError) {
                        console.error(`[FINGERPRINT] Failed to update report with attendance error:`, reportUpdateError);
                    }
                }
                // END NEW CODE
                // 11. Return success response with report details
                console.log(`[FINGERPRINT] Sending success response`);
                success_interceptor_1.SuccessInterceptor.send(res, {
                    report: {
                        id: report.id,
                        processingDate: report.processingDate,
                        fileName: report.fileName,
                        totalRecordsProcessed: report.totalRecordsProcessed,
                        recordsExcluded: report.recordsExcluded,
                        employeesProcessed: report.employeesProcessed,
                        employeesWithDeductions: report.employeesWithDeductions,
                        employeesSkipped: report.employeesSkipped,
                        totalDeductionAmount: report.totalDeductionAmount,
                        status: report.status,
                        // Add attendance stats to response
                        attendanceRecordsCreated,
                        attendanceRecordsUpdated,
                    },
                    deductions: deductionDetails.map((d) => ({
                        employeeId: d.employeeId,
                        minutesLate: d.minutesLate,
                        deductionAmount: d.deductionAmount,
                        occurrenceNumber: d.occurrenceNumber,
                        wasExempt: d.wasExempt,
                        withinAllowance: d.withinAllowance,
                    })),
                }, fingerprintMessages.uploaded, 201);
                console.log(`[FINGERPRINT] Process completed successfully at ${new Date().toISOString()}`);
            }
            catch (error) {
                console.log(`[FINGERPRINT] Error occurred during processing:`);
                console.error(error);
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, fingerprintMessages.errors.processingFailed, 500, undefined, error);
                }
            }
        };
        /**
         * Get a specific fingerprint attendance report
         */
        this.getReport = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get the report with deduction details
                const report = await index_1.prismaService.prisma.fingerprintAttendanceReport.findUnique({
                    where: { id },
                    include: {
                        deductionDetails: {
                            include: {
                                employee: {
                                    select: {
                                        id: true,
                                        name: true,
                                        employeeId: true,
                                        civilId: true,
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
                                        jobInfo: {
                                            select: {
                                                jobTitle: {
                                                    select: {
                                                        name: true,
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
                if (!report) {
                    throw new ApplicationError_1.ApplicationError({
                        en: "Fingerprint attendance report not found",
                        ar: "لم يتم العثور على تقرير الحضور بالبصمة",
                    }, 404);
                }
                // Format the response
                const formattedReport = {
                    id: report.id,
                    processingDate: report.processingDate,
                    processingMonth: report.processingMonth,
                    uploadedAt: report.uploadedAt,
                    fileName: report.fileName,
                    totalRecordsProcessed: report.totalRecordsProcessed,
                    recordsExcluded: report.recordsExcluded,
                    employeesProcessed: report.employeesProcessed,
                    employeesWithDeductions: report.employeesWithDeductions,
                    employeesSkipped: report.employeesSkipped,
                    totalDeductionAmount: report.totalDeductionAmount,
                    status: report.status,
                    errorMessage: report.errorMessage,
                    deductionDetails: report.deductionDetails.map((detail) => {
                        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
                        return ({
                            id: detail.id,
                            employeeId: detail.employeeId,
                            employeeName: ((_a = detail.employee) === null || _a === void 0 ? void 0 : _a.name) || "",
                            employeeNumber: ((_b = detail.employee) === null || _b === void 0 ? void 0 : _b.employeeId) || "",
                            civilId: ((_c = detail.employee) === null || _c === void 0 ? void 0 : _c.civilId) || "",
                            department: ((_e = (_d = detail.employee) === null || _d === void 0 ? void 0 : _d.department) === null || _e === void 0 ? void 0 : _e.name) || null,
                            branch: ((_g = (_f = detail.employee) === null || _f === void 0 ? void 0 : _f.branch) === null || _g === void 0 ? void 0 : _g.name) || null,
                            jobTitle: ((_k = (_j = (_h = detail.employee) === null || _h === void 0 ? void 0 : _h.jobInfo) === null || _j === void 0 ? void 0 : _j.jobTitle) === null || _k === void 0 ? void 0 : _k.name) || null,
                            fingerprintId: detail.fingerprintId,
                            actualClockIn: detail.actualClockIn,
                            scheduledClockIn: detail.scheduledClockIn,
                            minutesLate: detail.minutesLate,
                            occurrenceNumber: detail.occurrenceNumber,
                            deductionPercentage: detail.deductionPercentage,
                            deductionAmount: detail.deductionAmount,
                            wasExempt: detail.wasExempt,
                            exemptionReason: detail.exemptionReason,
                            withinAllowance: detail.withinAllowance,
                        });
                    }),
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedReport, fingerprintMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, fingerprintMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        /**
         * List all fingerprint attendance reports with pagination
         */
        this.listReports = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { page = "1", limit = "10", month, year } = req.query;
            try {
                const pageNumber = parseInt(page, 10);
                const limitNumber = parseInt(limit, 10);
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter based on month/year if provided
                const where = {};
                if (month && year) {
                    const monthNum = parseInt(month, 10);
                    const yearNum = parseInt(year, 10);
                    if (!isNaN(monthNum) &&
                        !isNaN(yearNum) &&
                        monthNum >= 1 &&
                        monthNum <= 12) {
                        where.processingMonth = {
                            gte: new Date(yearNum, monthNum - 1, 1),
                            lt: new Date(yearNum, monthNum, 1),
                        };
                    }
                }
                // Get reports with pagination
                const [reports, total] = await Promise.all([
                    index_1.prismaService.prisma.fingerprintAttendanceReport.findMany({
                        where,
                        skip,
                        take: limitNumber,
                        orderBy: { processingDate: "desc" },
                        include: {
                            _count: {
                                select: {
                                    deductionDetails: true,
                                },
                            },
                        },
                    }),
                    index_1.prismaService.prisma.fingerprintAttendanceReport.count({ where }),
                ]);
                // Format the response
                const formattedReports = reports.map((report) => ({
                    id: report.id,
                    processingDate: report.processingDate,
                    processingMonth: report.processingMonth,
                    uploadedAt: report.uploadedAt,
                    fileName: report.fileName,
                    totalRecordsProcessed: report.totalRecordsProcessed,
                    recordsExcluded: report.recordsExcluded,
                    employeesProcessed: report.employeesProcessed,
                    employeesWithDeductions: report.employeesWithDeductions,
                    employeesSkipped: report.employeesSkipped,
                    totalDeductionAmount: report.totalDeductionAmount,
                    deductionDetailsCount: report._count.deductionDetails,
                    status: report.status,
                    errorMessage: report.errorMessage,
                }));
                success_interceptor_1.SuccessInterceptor.send(res, {
                    data: formattedReports,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                }, fingerprintMessages.listed);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, fingerprintMessages.errors.listFailed, 500, undefined, error);
            }
        };
    }
};
exports.FingerprintAttendanceController = FingerprintAttendanceController;
exports.FingerprintAttendanceController = FingerprintAttendanceController = __decorate([
    (0, tsyringe_1.injectable)()
], FingerprintAttendanceController);
//# sourceMappingURL=fingerprint-attendance.controller.js.map