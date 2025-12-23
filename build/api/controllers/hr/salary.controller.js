"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalaryController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const format_decimal_1 = require("@/utils/format-decimal");
const salaryMessages = {
    created: {
        en: "Salary record created successfully",
        ar: "تم إنشاء سجل الراتب بنجاح",
    },
    retrieved: {
        en: "Salary details retrieved successfully",
        ar: "تم استرجاع تفاصيل الراتب بنجاح",
    },
    listed: {
        en: "Salary records listed successfully",
        ar: "تم سرد سجلات الرواتب بنجاح",
    },
    errors: {
        notFound: {
            en: "Employee not found",
            ar: "لم يتم العثور على الموظف",
        },
        noJobInfo: {
            en: "Employee has no job information",
            ar: "لا توجد معلومات وظيفية للموظف",
        },
        createFailed: {
            en: "Failed to create salary record",
            ar: "فشل في إنشاء سجل الراتب",
        },
        retrieveFailed: {
            en: "Failed to retrieve salary details",
            ar: "فشل في استرجاع تفاصيل الراتب",
        },
        listFailed: {
            en: "Failed to list salary records",
            ar: "فشل في سرد سجلات الرواتب",
        },
        invalidInput: {
            en: "Invalid input data",
            ar: "بيانات إدخال غير صالحة",
        },
        missingEmployeeId: {
            en: "Employee ID is required",
            ar: "معرف الموظف مطلوب",
        },
    },
};
let SalaryController = class SalaryController {
    async createSalary(req, res) {
        var _a, _b;
        const lang = res.locals.lang || "en";
        try {
            const { employeeId, paymentMethod, iban } = req.body;
            // Get the employee with job information and contract type
            const employee = await index_1.prismaService.prisma.employee.findUnique({
                where: { id: employeeId },
                include: {
                    jobInfo: {
                        include: {
                            contractType: true,
                        },
                    },
                },
            });
            if (!employee) {
                throw new ApplicationError_1.ApplicationError(salaryMessages.errors.notFound, 404);
            }
            if (!employee.jobInfo) {
                throw new ApplicationError_1.ApplicationError(salaryMessages.errors.noJobInfo, 400);
            }
            const salary = await index_1.prismaService.prisma.salary.create({
                data: {
                    employeeId,
                    employeeName: employee === null || employee === void 0 ? void 0 : employee.name,
                    salary: (_a = employee.jobInfo) === null || _a === void 0 ? void 0 : _a.salary,
                    contractType: ((_b = employee.jobInfo.contractType) === null || _b === void 0 ? void 0 : _b.name) || null,
                    paymentMethod,
                    iban,
                },
            });
            success_interceptor_1.SuccessInterceptor.send(res, salary, salaryMessages.created, 201);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, salaryMessages.errors.createFailed, 500, undefined, error);
            }
        }
    }
    async createSalariesForMonth(req, res) {
        var _a;
        try {
            const { month } = req.body; // Expected format: "2025-08" or "2025-08-01"
            // Validate month format
            if (!month || typeof month !== "string") {
                throw new ApplicationError_1.ApplicationError("Month parameter is required (format: YYYY-MM)", 400);
            }
            // Parse and validate the month
            const monthDate = new Date(`${month}-01`);
            if (isNaN(monthDate.getTime())) {
                throw new ApplicationError_1.ApplicationError("Invalid month format. Use YYYY-MM (e.g., 2025-08)", 400);
            }
            // Get start and end of the month for filtering
            const startOfMonth = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
            const endOfMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0, 23, 59, 59, 999);
            // Get all active, non-deleted employees with their job info
            const activeEmployees = await index_1.prismaService.prisma.employee.findMany({
                where: {
                    isActive: true,
                    isDeleted: false,
                },
                include: {
                    jobInfo: {
                        include: {
                            contractType: true,
                        },
                    },
                },
            });
            if (activeEmployees.length === 0) {
                success_interceptor_1.SuccessInterceptor.send(res, { message: "No active employees found", createdSalaries: [] }, "No active employees to process", 200);
                return;
            }
            // Get existing salary records for this month
            const existingSalaries = await index_1.prismaService.prisma.salary.findMany({
                where: {
                    month: {
                        gte: startOfMonth,
                        lte: endOfMonth,
                    },
                },
                select: {
                    employeeId: true,
                },
            });
            // Get employee IDs that already have salary records for this month
            const existingSalaryEmployeeIds = new Set(existingSalaries.map((s) => s.employeeId));
            // Filter employees who don't have salary records for this month
            const employeesNeedingSalary = activeEmployees.filter((employee) => !existingSalaryEmployeeIds.has(employee.id));
            if (employeesNeedingSalary.length === 0) {
                success_interceptor_1.SuccessInterceptor.send(res, {
                    message: "All active employees already have salary records for this month",
                    createdSalaries: [],
                    month: month,
                    totalActiveEmployees: activeEmployees.length,
                }, "All employees already have salary records for this month", 200);
                return;
            }
            // Prepare salary records to create
            const salariesToCreate = [];
            const skippedEmployees = [];
            for (const employee of employeesNeedingSalary) {
                if (!employee.jobInfo) {
                    skippedEmployees.push({
                        employeeId: employee.id,
                        employeeName: employee.name,
                        reason: "No job information found",
                    });
                    continue;
                }
                // Handle null paymentMethod by providing a default
                const paymentMethod = employee.jobInfo.paymentMethod || "BANK_TRANSFER";
                salariesToCreate.push({
                    employeeId: employee.id,
                    employeeName: employee.name,
                    salary: employee.jobInfo.salary,
                    contractType: ((_a = employee.jobInfo.contractType) === null || _a === void 0 ? void 0 : _a.name) || null,
                    paymentMethod: paymentMethod,
                    iban: employee.iban,
                    month: startOfMonth, // Set to first day of the month
                });
            }
            // Create salary records in bulk
            let createdSalaries = [];
            if (salariesToCreate.length > 0) {
                await index_1.prismaService.prisma.salary.createMany({
                    data: salariesToCreate,
                });
                // Get the created salary records with full details
                createdSalaries = await index_1.prismaService.prisma.salary.findMany({
                    where: {
                        employeeId: {
                            in: salariesToCreate.map((s) => s.employeeId),
                        },
                        month: {
                            gte: startOfMonth,
                            lte: endOfMonth,
                        },
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                            },
                        },
                    },
                });
            }
            // Prepare response
            const response = {
                month: month,
                totalActiveEmployees: activeEmployees.length,
                employeesAlreadyHadSalary: existingSalaryEmployeeIds.size,
                employeesProcessed: employeesNeedingSalary.length,
                salariesCreated: createdSalaries.length,
                employeesSkipped: skippedEmployees.length,
                createdSalaries,
                skippedEmployees,
            };
            success_interceptor_1.SuccessInterceptor.send(res, response, `Successfully created ${createdSalaries.length} salary records for ${month}`, 201);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, salaryMessages.errors.createFailed, 500, undefined, error);
            }
        }
    }
    async getSalaryDetails(req, res) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        const lang = res.locals.lang || "en";
        const { id } = req.params; // Changed from employeeId to id
        try {
            if (!id) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Salary ID is required",
                    ar: "معرف سجل الراتب مطلوب",
                }, 400);
            }
            // Find the salary record by ID
            const salary = await index_1.prismaService.prisma.salary.findUnique({
                where: { id },
                include: {
                    employee: {
                        include: {
                            jobInfo: {
                                include: {
                                    contractType: true,
                                    jobTitle: true,
                                    role: true,
                                },
                            },
                            department: true,
                            branch: true,
                        },
                    },
                },
            });
            if (!salary) {
                throw new ApplicationError_1.ApplicationError({
                    en: "Salary record not found",
                    ar: "لم يتم العثور على سجل الراتب",
                }, 404);
            }
            // Format the response with all required details
            const salaryDetails = {
                id: salary.id,
                amount: salary.salary,
                contractType: salary.contractType,
                paymentMethod: salary.paymentMethod,
                iban: salary.iban,
                createdAt: salary.createdAt,
                employee: {
                    id: salary.employee.id,
                    employeeId: salary.employee.employeeId,
                    name: salary.employee.name,
                    civilId: salary.employee.civilId,
                    department: ((_b = (_a = salary === null || salary === void 0 ? void 0 : salary.employee) === null || _a === void 0 ? void 0 : _a.department) === null || _b === void 0 ? void 0 : _b.name) || null,
                    jobTitle: ((_e = (_d = (_c = salary === null || salary === void 0 ? void 0 : salary.employee) === null || _c === void 0 ? void 0 : _c.jobInfo) === null || _d === void 0 ? void 0 : _d.jobTitle) === null || _e === void 0 ? void 0 : _e.name) || null,
                    phoneNumber: salary.employee.phoneNumber,
                    email: salary.employee.email,
                    branch: ((_g = (_f = salary === null || salary === void 0 ? void 0 : salary.employee) === null || _f === void 0 ? void 0 : _f.branch) === null || _g === void 0 ? void 0 : _g.name) || null,
                    currentPaymentMethod: (_h = salary.employee.jobInfo) === null || _h === void 0 ? void 0 : _h.paymentMethod,
                    currentSalary: (_j = salary.employee.jobInfo) === null || _j === void 0 ? void 0 : _j.salary,
                    currentContractType: (_l = (_k = salary.employee.jobInfo) === null || _k === void 0 ? void 0 : _k.contractType) === null || _l === void 0 ? void 0 : _l.name,
                },
            };
            success_interceptor_1.SuccessInterceptor.send(res, salaryDetails, salaryMessages.retrieved);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, salaryMessages.errors.retrieveFailed, 500, undefined, error);
            }
        }
    }
    async getAllSalaries(req, res) {
        const lang = res.locals.lang || "en";
        const { page = "1", limit = "10", search, branchId, isWages, date, } = req.query;
        try {
            const pageNumber = parseInt(page, 10);
            const limitNumber = parseInt(limit, 10);
            const skip = (pageNumber - 1) * limitNumber;
            // Get salary settings for per day calculations
            const salarySettings = await index_1.prismaService.prisma.hRSalarySettings.findFirst({
                orderBy: {
                    createdAt: "desc",
                },
            });
            // Default values if settings not found
            const wageEmployeeDays = (salarySettings === null || salarySettings === void 0 ? void 0 : salarySettings.wageEmployeeDays) || 26;
            const payrollEmployeeDays = (salarySettings === null || salarySettings === void 0 ? void 0 : salarySettings.payrollEmployeeDays) || 30;
            // Current date for checking
            const currentDate = new Date();
            // === START PRO-RATED SALARY CALCULATION LOGIC ===
            // Helper function to calculate working days in a specific month for employment periods
            const calculateWorkingDaysInMonth = (employmentPeriods, filterDate) => {
                const [year, month] = filterDate.split("-");
                const startOfMonth = new Date(parseInt(year), parseInt(month) - 1, 1);
                const endOfMonth = new Date(parseInt(year), parseInt(month), 0);
                let totalWorkingDays = 0;
                for (const period of employmentPeriods) {
                    const periodStart = new Date(period.startDate);
                    const periodEnd = period.endDate ? new Date(period.endDate) : null;
                    // Check if this period overlaps with the filtered month
                    const periodStartsBeforeOrDuringMonth = periodStart <= endOfMonth;
                    const periodEndsAfterOrDuringMonth = !periodEnd || periodEnd >= startOfMonth;
                    if (periodStartsBeforeOrDuringMonth && periodEndsAfterOrDuringMonth) {
                        // Calculate actual working days within the month for this period
                        const workingStartDate = periodStart > startOfMonth ? periodStart : startOfMonth;
                        const workingEndDate = periodEnd && periodEnd < endOfMonth ? periodEnd : endOfMonth;
                        // Calculate days difference (inclusive)
                        const timeDiff = workingEndDate.getTime() - workingStartDate.getTime();
                        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
                        totalWorkingDays += daysDiff;
                    }
                }
                return totalWorkingDays;
            };
            // Helper function to check if employee was terminated in the filtered month
            const wasTerminatedInFilteredMonth = (employmentPeriods, filterDate) => {
                const [year, month] = filterDate.split("-");
                const startOfMonth = new Date(parseInt(year), parseInt(month) - 1, 1);
                const endOfMonth = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999);
                // Check employment periods for termination in the filtered month
                for (const period of employmentPeriods) {
                    if (period.endDate) {
                        const terminationDate = new Date(period.endDate);
                        if (terminationDate >= startOfMonth &&
                            terminationDate <= endOfMonth) {
                            return true;
                        }
                    }
                }
                return false;
            };
            // === END PRO-RATED SALARY CALCULATION LOGIC ===
            // Helper function to check if employee should be included based on new business logic
            const shouldIncludeEmployee = (employmentPeriods, filterDate) => {
                // No employment periods means we can't determine status, include by default
                if (!employmentPeriods || employmentPeriods.length === 0) {
                    return true;
                }
                const lastPeriod = employmentPeriods[0];
                const secondLastPeriod = employmentPeriods[1];
                // If no date filter provided, use enhanced logic but still exclude terminated employees
                if (!filterDate) {
                    // Check for future rehire scenario
                    if ((lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.isRehire) &&
                        (lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.isActive) &&
                        (lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.startDate) > currentDate) {
                        return false; // Exclude future rehires when no specific month is requested
                    }
                    // Exclude terminated employees
                    if ((lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.endDate) && !(lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.isActive)) {
                        return false;
                    }
                    return true;
                }
                // Date filtering logic for specific month
                const [year, month] = filterDate.split("-");
                const startOfMonth = new Date(parseInt(year), parseInt(month) - 1, 1);
                const endOfMonth = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999);
                // Check rehire scenario: last record is future rehire
                if ((lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.isRehire) &&
                    (lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.isActive) &&
                    (lastPeriod === null || lastPeriod === void 0 ? void 0 : lastPeriod.startDate) > currentDate &&
                    secondLastPeriod) {
                    // Check if previous period's termination was in the filtered month
                    if (secondLastPeriod.endDate) {
                        const terminationDate = new Date(secondLastPeriod.endDate);
                        if (terminationDate >= startOfMonth &&
                            terminationDate <= endOfMonth) {
                            return true; // Include: terminated in filtered month, has future rehire
                        }
                    }
                    return false; // Future rehire but termination not in filtered month
                }
                // Regular case: check if employee worked during the filtered month
                for (const period of employmentPeriods) {
                    const periodStart = new Date(period.startDate);
                    const periodEnd = period.endDate ? new Date(period.endDate) : null;
                    // Check if this period overlaps with the filtered month
                    const periodStartsBeforeOrDuringMonth = periodStart <= endOfMonth;
                    const periodEndsAfterOrDuringMonth = !periodEnd || periodEnd >= startOfMonth;
                    if (periodStartsBeforeOrDuringMonth && periodEndsAfterOrDuringMonth) {
                        return true;
                    }
                }
                return false;
            };
            // Build the employee relation filter
            const employeeWhere = {
                // Always filter out deleted employees
                isDeleted: false,
            };
            // Add branchId filter if provided
            if (branchId) {
                employeeWhere.branchId = branchId;
            }
            // Add isWages filter if provided
            if (isWages !== undefined) {
                employeeWhere.isWages = isWages === "true";
            }
            // Build the main where condition
            const where = {
                // Always include the employee filter with isDeleted: false
                employee: employeeWhere,
            };
            // Add search conditions if provided
            if (search) {
                const searchStr = search;
                where.OR = [
                    { employeeName: { contains: searchStr, mode: "insensitive" } },
                    {
                        employee: {
                            OR: [
                                { civilId: { contains: searchStr, mode: "insensitive" } },
                                { employeeId: { contains: searchStr, mode: "insensitive" } },
                            ],
                            // Maintain the isDeleted filter in the search condition
                            isDeleted: false,
                        },
                    },
                ];
            }
            // Extract date string for helper function
            let dateFilter;
            // Add date filtering if provided
            if (date) {
                const dateStr = date;
                // Validate date format (YYYY-MM)
                const dateRegex = /^\d{4}-\d{2}$/;
                if (dateRegex.test(dateStr)) {
                    dateFilter = dateStr; // Store for helper function
                    const [year, month] = dateStr.split("-");
                    // Create start and end dates for the month
                    const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
                    const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999);
                    // Add date filter to where condition
                    where.month = {
                        gte: startDate,
                        lte: endDate,
                    };
                }
            }
            // STEP 1: Get ALL salary records (without pagination) to calculate correct totals
            const allSalariesForTotals = await index_1.prismaService.prisma.salary.findMany({
                where,
                select: {
                    id: true,
                    salary: true,
                    employee: {
                        select: {
                            id: true,
                            isWages: true,
                            EmploymentPeriod: {
                                orderBy: {
                                    startDate: "desc",
                                },
                                select: {
                                    startDate: true,
                                    endDate: true,
                                    isActive: true,
                                    isRehire: true,
                                },
                            },
                        },
                    },
                },
            });
            // Apply the NEW filtering logic to get the complete filtered dataset
            const filteredSalariesForTotals = allSalariesForTotals.filter((salary) => {
                return shouldIncludeEmployee(salary.employee.EmploymentPeriod, dateFilter);
            });
            // Calculate correct totals from the complete filtered dataset
            const correctTotalItems = filteredSalariesForTotals.length;
            let totalSalaryAmount = 0;
            // === START UPDATED PRO-RATED TOTAL CALCULATION ===
            filteredSalariesForTotals.forEach((salary) => {
                if (salary.salary) {
                    // Check if we need to apply pro-rating for total calculation
                    if (dateFilter) {
                        // Only pro-rate if employee was terminated in the filtered month
                        if (wasTerminatedInFilteredMonth(salary.employee.EmploymentPeriod, dateFilter)) {
                            const isWagesEmployee = salary.employee.isWages;
                            const divisor = isWagesEmployee
                                ? wageEmployeeDays
                                : payrollEmployeeDays;
                            const salaryPerDay = Number(salary.salary) / divisor;
                            const actualWorkingDays = calculateWorkingDaysInMonth(salary.employee.EmploymentPeriod, dateFilter);
                            const proRatedSalary = salaryPerDay * actualWorkingDays;
                            totalSalaryAmount += proRatedSalary;
                        }
                        else {
                            // Not terminated in filtered month, use full salary
                            totalSalaryAmount += Number(salary.salary);
                        }
                    }
                    else {
                        // No date filter, use full salary
                        totalSalaryAmount += Number(salary.salary);
                    }
                }
            });
            // === END UPDATED PRO-RATED TOTAL CALCULATION ===
            // STEP 2: Get paginated salary records with full includes for display
            const [paginatedSalaries] = await Promise.all([
                index_1.prismaService.prisma.salary.findMany({
                    where,
                    skip,
                    take: limitNumber,
                    orderBy: { createdAt: "desc" },
                    include: {
                        employee: {
                            include: {
                                department: true,
                                branch: true,
                                jobInfo: {
                                    include: {
                                        jobTitle: true,
                                    },
                                },
                                // Include employment periods to check for termination/rehire status
                                EmploymentPeriod: {
                                    orderBy: {
                                        startDate: "desc",
                                    },
                                },
                            },
                        },
                    },
                }),
            ]);
            // Apply the NEW filtering logic to paginated results
            const salaries = paginatedSalaries.filter((salary) => {
                return shouldIncludeEmployee(salary.employee.EmploymentPeriod, dateFilter);
            });
            // Calculate total employees count for the branch or overall
            let employeeCount = 0;
            if (branchId) {
                // Get total employees count for the specified branch
                employeeCount = await index_1.prismaService.prisma.employee.count({
                    where: {
                        branchId: branchId,
                        isDeleted: false,
                        isActive: true,
                    },
                });
            }
            else {
                // Get total employees count across all branches
                employeeCount = await index_1.prismaService.prisma.employee.count({
                    where: {
                        isDeleted: false,
                        isActive: true,
                    },
                });
            }
            // Format the response data with salary per day calculation
            const formattedSalaries = salaries.map((salary) => {
                var _a, _b, _c, _d, _e, _f, _g;
                // Calculate salary per day based on employee type
                const isWagesEmployee = salary.employee.isWages;
                let salaryPerDay = null;
                if (salary.salary) {
                    const divisor = isWagesEmployee
                        ? wageEmployeeDays
                        : payrollEmployeeDays;
                    // Perform precise division and preserve full precision internally
                    salaryPerDay = Number(salary.salary) / divisor;
                }
                // === START UPDATED PRO-RATED SALARY CALCULATION FOR INDIVIDUAL RECORDS ===
                let finalSalaryAmount = salary.salary
                    ? Number(salary.salary)
                    : null;
                let isProRated = false;
                // Apply pro-rating only when date filtering is active AND employee was terminated in the filtered month
                if (dateFilter && salary.salary && salaryPerDay) {
                    // Only pro-rate if employee was terminated in the filtered month
                    if (wasTerminatedInFilteredMonth(salary.employee.EmploymentPeriod, dateFilter)) {
                        const workingDays = calculateWorkingDaysInMonth(salary.employee.EmploymentPeriod, dateFilter);
                        // Keep precise calculation internally
                        finalSalaryAmount = salaryPerDay * workingDays;
                        isProRated = true;
                    }
                }
                // === END UPDATED PRO-RATED SALARY CALCULATION FOR INDIVIDUAL RECORDS ===
                return {
                    id: salary.id,
                    employeeId: salary.employeeId,
                    employeeName: salary.employeeName,
                    civilId: salary.employee.civilId,
                    department: ((_b = (_a = salary === null || salary === void 0 ? void 0 : salary.employee) === null || _a === void 0 ? void 0 : _a.department) === null || _b === void 0 ? void 0 : _b.name) || null,
                    jobTitle: ((_e = (_d = (_c = salary === null || salary === void 0 ? void 0 : salary.employee) === null || _c === void 0 ? void 0 : _c.jobInfo) === null || _d === void 0 ? void 0 : _d.jobTitle) === null || _e === void 0 ? void 0 : _e.name) || null,
                    phoneNumber: salary.employee.phoneNumber,
                    email: salary.employee.email,
                    branch: ((_g = (_f = salary === null || salary === void 0 ? void 0 : salary.employee) === null || _f === void 0 ? void 0 : _f.branch) === null || _g === void 0 ? void 0 : _g.name) || null,
                    salary: finalSalaryAmount
                        ? (0, format_decimal_1.formatTwoDecimals)(finalSalaryAmount)
                        : salary.salary
                            ? Number(salary.salary)
                            : null, // Pro-rated or original
                    originalSalary: salary.salary ? Number(salary.salary) : null,
                    salaryPerDay: salaryPerDay ? (0, format_decimal_1.formatTwoDecimals)(salaryPerDay) : null,
                    isProRated,
                    contractType: salary.contractType,
                    paymentMethod: salary.paymentMethod,
                    iban: salary.iban,
                    createdAt: salary.createdAt,
                };
            });
            success_interceptor_1.SuccessInterceptor.send(res, {
                data: formattedSalaries,
                pagination: {
                    page: pageNumber,
                    limit: limitNumber,
                    totalItems: correctTotalItems, // Now shows correct total across all pages
                    totalPages: Math.ceil(correctTotalItems / limitNumber),
                },
                summary: {
                    totalEmployees: employeeCount,
                    totalSalaryAmount: (0, format_decimal_1.formatTwoDecimals)(totalSalaryAmount),
                },
            }, salaryMessages.listed);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, salaryMessages.errors.listFailed, 500, undefined, error);
        }
    }
};
exports.SalaryController = SalaryController;
exports.SalaryController = SalaryController = __decorate([
    (0, tsyringe_1.injectable)()
], SalaryController);
//# sourceMappingURL=salary.controller.js.map