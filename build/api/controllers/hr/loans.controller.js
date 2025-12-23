"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoansController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const client_1 = require("@prisma/client");
const loanMessages = {
    created: {
        en: "Loan created successfully",
        ar: "تم إنشاء القرض بنجاح",
    },
    updated: {
        en: "Loan updated successfully",
        ar: "تم تحديث القرض بنجاح",
    },
    deleted: {
        en: "Loan deleted successfully",
        ar: "تم حذف القرض بنجاح",
    },
    retrieved: {
        en: "Loans retrieved successfully",
        ar: "تم استرجاع القروض بنجاح",
    },
    installmentPaid: {
        en: "Installment marked as paid successfully",
        ar: "تم تحديد القسط كمدفوع بنجاح",
    },
    allInstallmentsPaid: {
        en: "All installments have been paid and loan marked as completed",
        ar: "تم دفع جميع الأقساط وتم تحديد القرض كمكتمل",
    },
    errors: {
        createFailed: {
            en: "Failed to create loan",
            ar: "فشل في إنشاء القرض",
        },
        updateFailed: {
            en: "Failed to update loan",
            ar: "فشل في تحديث القرض",
        },
        deleteFailed: {
            en: "Failed to delete loan",
            ar: "فشل في حذف القرض",
        },
        retrieveFailed: {
            en: "Failed to retrieve loans",
            ar: "فشل في استرجاع القروض",
        },
        loanNotFound: {
            en: "Loan not found",
            ar: "القرض غير موجود",
        },
        installmentNotFound: {
            en: "Installment not found",
            ar: "القسط غير موجود",
        },
        employeeNotFound: {
            en: "Employee not found",
            ar: "الموظف غير موجود",
        },
        loanStarted: {
            en: "Cannot delete a loan that has started payments",
            ar: "لا يمكن حذف قرض بدأت مدفوعاته",
        },
        installmentAlreadyPaid: {
            en: "Installment is already paid",
            ar: "القسط مدفوع بالفعل",
        },
        paymentFailed: {
            en: "Failed to process payment",
            ar: "فشل في معالجة الدفع",
        },
    },
};
let LoansController = class LoansController {
    constructor() {
        // Check if loan has any paid installments
        this.hasStartedPayments = async (loanId) => {
            const paidInstallmentsCount = await index_1.prismaService.prisma.loanInstallment.count({
                where: {
                    loanId,
                    status: client_1.InstallmentStatus.PAID,
                },
            });
            return paidInstallmentsCount > 0;
        };
        // Check if all installments are paid and update loan status if needed
        this.checkAndUpdateLoanStatus = async (loanId) => {
            const [unpaidCount, loan] = await index_1.prismaService.prisma.$transaction([
                index_1.prismaService.prisma.loanInstallment.count({
                    where: {
                        loanId,
                        status: client_1.InstallmentStatus.NOT_PAID,
                    },
                }),
                index_1.prismaService.prisma.loan.findUnique({
                    where: { id: loanId },
                }),
            ]);
            if (unpaidCount === 0 && loan && loan.status !== client_1.LoanStatus.COMPLETED) {
                await index_1.prismaService.prisma.$transaction([
                    index_1.prismaService.prisma.loan.update({
                        where: { id: loanId },
                        data: {
                            status: client_1.LoanStatus.COMPLETED,
                            remainingAmount: 0,
                        },
                    }),
                ]);
                return true;
            }
            return false;
        };
        this.createLoan = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Verify employee exists
                const employee = await index_1.prismaService.prisma.employee.findUnique({
                    where: { id: data.employeeId },
                });
                if (!employee) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.employeeNotFound, 404);
                }
                // Calculate monthly amount (rounding to 2 decimal places)
                const amount = Number(data.amount);
                const totalInstallments = Number(data.totalInstallments);
                const monthlyAmount = Number((amount / totalInstallments).toFixed(2));
                // Calculate any rounding difference for the last installment
                const roundingDifference = Number((amount - monthlyAmount * totalInstallments).toFixed(2));
                // Use provided startDate or default to current date
                // Using type assertion to bypass TypeScript type checking
                const startDate = data.startDate
                    ? new Date(data.startDate)
                    : new Date();
                // Create loan with transaction to ensure atomicity
                const loan = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Create the loan
                    const newLoan = await prisma.loan.create({
                        data: {
                            employeeId: data.employeeId,
                            type: data.type,
                            amount: amount,
                            totalInstallments: totalInstallments,
                            monthlyAmount: monthlyAmount,
                            remainingAmount: amount,
                            status: client_1.LoanStatus.NOT_COMPLETED,
                            startDate: startDate, // Use the startDate
                            statusHistory: {
                                create: {
                                // Just create a history record with the default date
                                },
                            },
                        },
                        include: {
                            employee: {
                                select: {
                                    name: true,
                                    employeeId: true,
                                },
                            },
                        },
                    });
                    // Calculate installment due dates - starting from startDate
                    const baseDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
                    // Create installments with due dates
                    const installments = Array.from({ length: totalInstallments }, (_, i) => {
                        // Add any rounding difference to the last installment
                        const installmentAmount = i === totalInstallments - 1
                            ? monthlyAmount + roundingDifference
                            : monthlyAmount;
                        // Calculate due date (startDate + i months)
                        const dueDate = new Date(baseDate);
                        dueDate.setMonth(dueDate.getMonth() + i);
                        return {
                            loanId: newLoan.id,
                            installmentNumber: i + 1,
                            amount: installmentAmount,
                            dueDate: dueDate,
                            status: client_1.InstallmentStatus.NOT_PAID,
                        };
                    });
                    await prisma.loanInstallment.createMany({
                        data: installments,
                    });
                    return newLoan;
                });
                success_interceptor_1.SuccessInterceptor.send(res, loan, loanMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, loanMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getLoans = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { employeeId, type, status, page, limit } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {};
                if (employeeId)
                    where.employeeId = employeeId;
                if (type)
                    where.type = type;
                if (status)
                    where.status = status;
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.loan.count({ where });
                // Fetch paginated loans with employee info and status history
                const loans = await index_1.prismaService.prisma.loan.findMany({
                    where,
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                        // Include status history (dates only)
                        statusHistory: {
                            orderBy: {
                                date: "desc",
                            },
                            select: {
                                id: true,
                                date: true,
                            },
                        },
                        // Include installment summary
                        _count: {
                            select: {
                                installments: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip,
                    take: limitNumber,
                });
                // Get paid installments count for each loan
                const loansWithInstallmentCounts = await Promise.all(loans.map(async (loan) => {
                    const paidInstallments = await index_1.prismaService.prisma.loanInstallment.count({
                        where: {
                            loanId: loan.id,
                            status: client_1.InstallmentStatus.PAID,
                        },
                    });
                    return Object.assign(Object.assign({}, loan), { paidInstallments, totalInstallments: loan._count.installments });
                }));
                // Format response with pagination
                const response = {
                    items: loansWithInstallmentCounts.map((loan) => {
                        // Remove _count from the response but keep status history
                        const { _count } = loan, loanData = __rest(loan, ["_count"]);
                        return loanData;
                    }),
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, loanMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, loanMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getLoanById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get loan with all related data
                const loan = await index_1.prismaService.prisma.loan.findUnique({
                    where: { id },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                employeeId: true,
                                department: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                        installments: {
                            orderBy: {
                                installmentNumber: "asc",
                            },
                        },
                        statusHistory: {
                            orderBy: {
                                createdAt: "desc",
                            },
                        },
                    },
                });
                if (!loan) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.loanNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, loan, loanMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, loanMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateLoan = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing loan
                const loan = await index_1.prismaService.prisma.loan.findUnique({
                    where: { id },
                });
                if (!loan) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.loanNotFound, 404);
                }
                // Update loan and create history record in a transaction
                const updatedLoan = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Update the loan
                    const updated = await prisma.loan.update({
                        where: { id },
                        data: {
                            type: data.type,
                        },
                        include: {
                            employee: {
                                select: {
                                    name: true,
                                    employeeId: true,
                                },
                            },
                        },
                    });
                    // Create a status history record with custom date if provided
                    if (data.historyDate) {
                        await prisma.loanStatusHistory.create({
                            data: {
                                loanId: id,
                                date: data.historyDate, // Use provided date
                            },
                        });
                    }
                    return updated;
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedLoan, loanMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, loanMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteLoan = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find loan to ensure it exists
                const loan = await index_1.prismaService.prisma.loan.findUnique({
                    where: { id },
                });
                if (!loan) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.loanNotFound, 404);
                }
                // Check if loan has any paid installments
                const hasStarted = await this.hasStartedPayments(id);
                if (hasStarted) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.loanStarted, 400);
                }
                // Delete loan (cascades to installments and status history)
                await index_1.prismaService.prisma.loan.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, loanMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, loanMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.updateInstallmentDueDate = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find the installment
                const installment = await index_1.prismaService.prisma.loanInstallment.findUnique({
                    where: { id },
                    include: {
                        loan: true,
                    },
                });
                if (!installment) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.installmentNotFound, 404);
                }
                // Check if already paid - can't update due date for paid installments
                if (installment.status === client_1.InstallmentStatus.PAID) {
                    throw new ApplicationError_1.ApplicationError({
                        en: "Cannot update due date for an installment that is already paid",
                        ar: "لا يمكن تحديث تاريخ الاستحقاق لقسط تم دفعه بالفعل",
                    }, 400);
                }
                // Update the due date
                const updatedInstallment = await index_1.prismaService.prisma.loanInstallment.update({
                    where: { id },
                    data: {
                        dueDate: data.dueDate,
                    },
                    include: {
                        loan: {
                            select: {
                                id: true,
                                employeeId: true,
                                amount: true,
                                type: true,
                                status: true,
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedInstallment, {
                    en: "Installment due date updated successfully",
                    ar: "تم تحديث تاريخ استحقاق القسط بنجاح",
                });
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, {
                        en: "Failed to update installment due date",
                        ar: "فشل في تحديث تاريخ استحقاق القسط",
                    }, 500, undefined, error);
                }
            }
        };
        this.markInstallmentAsPaid = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find the installment
                const installment = await index_1.prismaService.prisma.loanInstallment.findUnique({
                    where: { id },
                    include: {
                        loan: true,
                    },
                });
                if (!installment) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.installmentNotFound, 404);
                }
                // Check if already paid
                if (installment.status === client_1.InstallmentStatus.PAID) {
                    throw new ApplicationError_1.ApplicationError(loanMessages.errors.installmentAlreadyPaid, 400);
                }
                // Process payment and update loan remaining amount in a transaction
                await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Mark installment as paid
                    await prisma.loanInstallment.update({
                        where: { id },
                        data: {
                            status: client_1.InstallmentStatus.PAID,
                            paymentDate: new Date(),
                        },
                    });
                    // Update loan remaining amount
                    const newRemainingAmount = Number(installment.loan.remainingAmount) - Number(installment.amount);
                    await prisma.loan.update({
                        where: { id: installment.loanId },
                        data: {
                            remainingAmount: Math.max(0, newRemainingAmount), // Ensure not negative
                        },
                    });
                });
                // Check if all installments are now paid
                const allPaid = await this.checkAndUpdateLoanStatus(installment.loanId);
                // Get updated installment with loan data
                const updatedInstallment = await index_1.prismaService.prisma.loanInstallment.findUnique({
                    where: { id },
                    include: {
                        loan: {
                            include: {
                                installments: {
                                    orderBy: {
                                        installmentNumber: "asc",
                                    },
                                },
                            },
                        },
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedInstallment, allPaid
                    ? loanMessages.allInstallmentsPaid
                    : loanMessages.installmentPaid);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, loanMessages.errors.paymentFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.LoansController = LoansController;
exports.LoansController = LoansController = __decorate([
    (0, tsyringe_1.injectable)()
], LoansController);
//# sourceMappingURL=loans.controller.js.map