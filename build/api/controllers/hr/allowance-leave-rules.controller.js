"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllowanceLeaveRulesController = void 0;
const tsyringe_1 = require("tsyringe");
const client_1 = require("@prisma/client");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const allowanceLeaveRulesMessages = {
    updated: {
        en: "Allowance leave rules updated successfully",
        ar: "تم تحديث قواعد البدلات أثناء الإجازة بنجاح",
    },
    retrieved: {
        en: "Allowance leave rules retrieved successfully",
        ar: "تم استرجاع قواعد البدلات أثناء الإجازة بنجاح",
    },
    errors: {
        updateFailed: {
            en: "Failed to update allowance leave rules",
            ar: "فشل في تحديث قواعد البدلات أثناء الإجازة",
        },
        retrieveFailed: {
            en: "Failed to retrieve allowance leave rules",
            ar: "فشل في استرجاع قواعد البدلات أثناء الإجازة",
        },
        invalidInput: {
            en: "Invalid input data",
            ar: "بيانات إدخال غير صالحة",
        },
    },
};
let AllowanceLeaveRulesController = class AllowanceLeaveRulesController {
    async getAllowanceLeaveRules(req, res) {
        const lang = res.locals.lang || "en";
        try {
            // Fetch all allowance leave rules
            const allowanceLeaveRules = await index_1.prismaService.prisma.allowanceLeaveRule.findMany({
                include: {
                    allowance: {
                        include: {
                            allowanceSetting: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                        },
                    },
                },
            });
            // Fetch all exempted employees with their names
            const exemptedEmployees = await index_1.prismaService.prisma.allowanceRuleExemptedEmployee.findMany({
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            // Organize the data into the required format with allowance details
            const vacationGrantedAllowances = allowanceLeaveRules
                .filter((rule) => rule.leaveType === client_1.LeaveType.VACATION && rule.isGranted)
                .map((rule) => ({
                id: rule.allowanceId,
                name: rule.allowance.allowanceSetting.name,
            }));
            const vacationNotGrantedAllowances = allowanceLeaveRules
                .filter((rule) => rule.leaveType === client_1.LeaveType.VACATION && !rule.isGranted)
                .map((rule) => ({
                id: rule.allowanceId,
                name: rule.allowance.allowanceSetting.name,
            }));
            const sickLeaveGrantedAllowances = allowanceLeaveRules
                .filter((rule) => rule.leaveType === client_1.LeaveType.SICK_LEAVE && rule.isGranted)
                .map((rule) => ({
                id: rule.allowanceId,
                name: rule.allowance.allowanceSetting.name,
            }));
            const sickLeaveNotGrantedAllowances = allowanceLeaveRules
                .filter((rule) => rule.leaveType === client_1.LeaveType.SICK_LEAVE && !rule.isGranted)
                .map((rule) => ({
                id: rule.allowanceId,
                name: rule.allowance.allowanceSetting.name,
            }));
            // Include both employee ID and name in the response
            const exemptedEmployeesWithNames = exemptedEmployees.map((emp) => ({
                id: emp.employeeId,
                name: emp.employee.name,
            }));
            const formattedResponse = {
                vacationRules: {
                    grantedAllowances: vacationGrantedAllowances,
                    notGrantedAllowances: vacationNotGrantedAllowances,
                },
                sickLeaveRules: {
                    grantedAllowances: sickLeaveGrantedAllowances,
                    notGrantedAllowances: sickLeaveNotGrantedAllowances,
                },
                exemptedEmployees: exemptedEmployeesWithNames,
            };
            success_interceptor_1.SuccessInterceptor.send(res, formattedResponse, allowanceLeaveRulesMessages.retrieved);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, allowanceLeaveRulesMessages.errors.retrieveFailed, 500, undefined, error);
        }
    }
    async updateAllowanceLeaveRules(req, res) {
        const lang = res.locals.lang || "en";
        try {
            const { vacationRules, sickLeaveRules, exemptedEmployees } = req.body;
            // Wrap all operations in a transaction
            const result = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                // 1. Handle Vacation Rules
                if (vacationRules) {
                    // Delete existing rules that are not in the new lists
                    const existingVacationRules = await prisma.allowanceLeaveRule.findMany({
                        where: { leaveType: client_1.LeaveType.VACATION },
                        select: { allowanceId: true, isGranted: true },
                    });
                    const existingGrantedIds = existingVacationRules
                        .filter((rule) => rule.isGranted)
                        .map((rule) => rule.allowanceId);
                    const existingNotGrantedIds = existingVacationRules
                        .filter((rule) => !rule.isGranted)
                        .map((rule) => rule.allowanceId);
                    // Handle granted allowances
                    if (vacationRules.grantedAllowances) {
                        // Delete records not in the new list
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.VACATION,
                                isGranted: true,
                                allowanceId: {
                                    notIn: vacationRules.grantedAllowances,
                                },
                            },
                        });
                        // Add new records
                        const newGrantedIds = vacationRules.grantedAllowances.filter((id) => !existingGrantedIds.includes(id));
                        for (const allowanceId of newGrantedIds) {
                            await prisma.allowanceLeaveRule.create({
                                data: {
                                    allowanceId,
                                    leaveType: client_1.LeaveType.VACATION,
                                    isGranted: true,
                                },
                            });
                        }
                    }
                    else {
                        // If grantedAllowances not provided, delete all granted allowances
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.VACATION,
                                isGranted: true,
                            },
                        });
                    }
                    // Handle not granted allowances
                    if (vacationRules.notGrantedAllowances) {
                        // Delete records not in the new list
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.VACATION,
                                isGranted: false,
                                allowanceId: {
                                    notIn: vacationRules.notGrantedAllowances,
                                },
                            },
                        });
                        // Add new records
                        const newNotGrantedIds = vacationRules.notGrantedAllowances.filter((id) => !existingNotGrantedIds.includes(id));
                        for (const allowanceId of newNotGrantedIds) {
                            await prisma.allowanceLeaveRule.create({
                                data: {
                                    allowanceId,
                                    leaveType: client_1.LeaveType.VACATION,
                                    isGranted: false,
                                },
                            });
                        }
                    }
                    else {
                        // If notGrantedAllowances not provided, delete all not granted allowances
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.VACATION,
                                isGranted: false,
                            },
                        });
                    }
                }
                // 2. Handle Sick Leave Rules
                if (sickLeaveRules) {
                    // Delete existing rules that are not in the new lists
                    const existingSickLeaveRules = await prisma.allowanceLeaveRule.findMany({
                        where: { leaveType: client_1.LeaveType.SICK_LEAVE },
                        select: { allowanceId: true, isGranted: true },
                    });
                    const existingGrantedIds = existingSickLeaveRules
                        .filter((rule) => rule.isGranted)
                        .map((rule) => rule.allowanceId);
                    const existingNotGrantedIds = existingSickLeaveRules
                        .filter((rule) => !rule.isGranted)
                        .map((rule) => rule.allowanceId);
                    // Handle granted allowances
                    if (sickLeaveRules.grantedAllowances) {
                        // Delete records not in the new list
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.SICK_LEAVE,
                                isGranted: true,
                                allowanceId: {
                                    notIn: sickLeaveRules.grantedAllowances,
                                },
                            },
                        });
                        // Add new records
                        const newGrantedIds = sickLeaveRules.grantedAllowances.filter((id) => !existingGrantedIds.includes(id));
                        for (const allowanceId of newGrantedIds) {
                            await prisma.allowanceLeaveRule.create({
                                data: {
                                    allowanceId,
                                    leaveType: client_1.LeaveType.SICK_LEAVE,
                                    isGranted: true,
                                },
                            });
                        }
                    }
                    else {
                        // If grantedAllowances not provided, delete all granted allowances
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.SICK_LEAVE,
                                isGranted: true,
                            },
                        });
                    }
                    // Handle not granted allowances
                    if (sickLeaveRules.notGrantedAllowances) {
                        // Delete records not in the new list
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.SICK_LEAVE,
                                isGranted: false,
                                allowanceId: {
                                    notIn: sickLeaveRules.notGrantedAllowances,
                                },
                            },
                        });
                        // Add new records
                        const newNotGrantedIds = sickLeaveRules.notGrantedAllowances.filter((id) => !existingNotGrantedIds.includes(id));
                        for (const allowanceId of newNotGrantedIds) {
                            await prisma.allowanceLeaveRule.create({
                                data: {
                                    allowanceId,
                                    leaveType: client_1.LeaveType.SICK_LEAVE,
                                    isGranted: false,
                                },
                            });
                        }
                    }
                    else {
                        // If notGrantedAllowances not provided, delete all not granted allowances
                        await prisma.allowanceLeaveRule.deleteMany({
                            where: {
                                leaveType: client_1.LeaveType.SICK_LEAVE,
                                isGranted: false,
                            },
                        });
                    }
                }
                // 3. Handle Exempted Employees
                // First, delete all existing exemptions
                await prisma.allowanceRuleExemptedEmployee.deleteMany({});
                // Then create new exemptions for each employee in the list
                if (exemptedEmployees && exemptedEmployees.length > 0) {
                    for (const employeeId of exemptedEmployees) {
                        await prisma.allowanceRuleExemptedEmployee.create({
                            data: { employeeId },
                        });
                    }
                }
                // Return the updated configuration
                return {
                    vacationRules: {
                        grantedAllowances: (vacationRules === null || vacationRules === void 0 ? void 0 : vacationRules.grantedAllowances) || [],
                        notGrantedAllowances: (vacationRules === null || vacationRules === void 0 ? void 0 : vacationRules.notGrantedAllowances) || [],
                    },
                    sickLeaveRules: {
                        grantedAllowances: (sickLeaveRules === null || sickLeaveRules === void 0 ? void 0 : sickLeaveRules.grantedAllowances) || [],
                        notGrantedAllowances: (sickLeaveRules === null || sickLeaveRules === void 0 ? void 0 : sickLeaveRules.notGrantedAllowances) || [],
                    },
                    exemptedEmployees: exemptedEmployees || [],
                };
            });
            success_interceptor_1.SuccessInterceptor.send(res, result, allowanceLeaveRulesMessages.updated);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, allowanceLeaveRulesMessages.errors.updateFailed, 500, undefined, error);
            }
        }
    }
};
exports.AllowanceLeaveRulesController = AllowanceLeaveRulesController;
exports.AllowanceLeaveRulesController = AllowanceLeaveRulesController = __decorate([
    (0, tsyringe_1.injectable)()
], AllowanceLeaveRulesController);
//# sourceMappingURL=allowance-leave-rules.controller.js.map