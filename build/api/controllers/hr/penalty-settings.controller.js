"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PenaltySettingsController = void 0;
const tsyringe_1 = require("tsyringe");
const client_1 = require("@prisma/client");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const penaltySettingsMessages = {
    updated: {
        en: "Penalty settings updated successfully",
        ar: "تم تحديث إعدادات العقوبات بنجاح",
    },
    retrieved: {
        en: "Penalty settings retrieved successfully",
        ar: "تم استرجاع إعدادات العقوبات بنجاح",
    },
    errors: {
        updateFailed: {
            en: "Failed to update penalty settings",
            ar: "فشل في تحديث إعدادات العقوبات",
        },
        retrieveFailed: {
            en: "Failed to retrieve penalty settings",
            ar: "فشل في استرجاع إعدادات العقوبات",
        },
        invalidInput: {
            en: "Invalid input data",
            ar: "بيانات إدخال غير صالحة",
        },
    },
};
let PenaltySettingsController = class PenaltySettingsController {
    constructor() {
        // Use arrow function to preserve "this" context
        this.getPenaltySettings = async (req, res) => {
            const lang = res.locals.lang || "en";
            try {
                // Fetch all penalty settings
                const penaltySettings = await index_1.prismaService.prisma.penaltySetting.findMany({
                    orderBy: {
                        penaltyType: "asc",
                    },
                });
                // Organize the data into a structured format
                const formattedResponse = {
                    absence: this.findSettingByType(penaltySettings, client_1.PenaltyType.ABSENCE),
                    sickLeave: this.findSettingByType(penaltySettings, client_1.PenaltyType.SICK_LEAVE),
                    attendance: this.findSettingByType(penaltySettings, client_1.PenaltyType.ATTENDANCE),
                    longLeave: this.findSettingByType(penaltySettings, client_1.PenaltyType.LONG_LEAVE),
                };
                success_interceptor_1.SuccessInterceptor.send(res, formattedResponse, penaltySettingsMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, penaltySettingsMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        // Use arrow function to preserve "this" context
        this.updatePenaltySettings = async (req, res) => {
            const lang = res.locals.lang || "en";
            try {
                const { absence, sickLeave, attendance, longLeave } = req.body;
                // Wrap all operations in a transaction
                const result = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                    // Explicitly type the updatedSettings object
                    const updatedSettings = {};
                    // Update ABSENCE setting
                    if (absence) {
                        updatedSettings.absence = await this.upsertPenaltySetting(prisma, client_1.PenaltyType.ABSENCE, absence.maxDays, absence.deductionType, absence.amount);
                    }
                    // Update SICK_LEAVE setting
                    if (sickLeave) {
                        updatedSettings.sickLeave = await this.upsertPenaltySetting(prisma, client_1.PenaltyType.SICK_LEAVE, sickLeave.maxDays, sickLeave.deductionType, sickLeave.amount);
                    }
                    // Update ATTENDANCE setting
                    if (attendance) {
                        updatedSettings.attendance = await this.upsertPenaltySetting(prisma, client_1.PenaltyType.ATTENDANCE, attendance.maxDays, attendance.deductionType, attendance.amount);
                    }
                    // Update LONG_LEAVE setting
                    if (longLeave) {
                        updatedSettings.longLeave = await this.upsertPenaltySetting(prisma, client_1.PenaltyType.LONG_LEAVE, longLeave.maxDays, longLeave.deductionType, longLeave.amount);
                    }
                    return updatedSettings;
                });
                success_interceptor_1.SuccessInterceptor.send(res, result, penaltySettingsMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, penaltySettingsMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
    }
    // Helper method - fix return type to match actual implementation
    findSettingByType(settings, type) {
        const setting = settings.find((s) => s.penaltyType === type);
        if (setting) {
            return {
                id: setting.id,
                maxDays: setting.maxDays,
                deductionType: setting.deductionType,
                amount: setting.amount.toString(), // Convert Decimal to string for JSON
            };
        }
        return null;
    }
    // Helper method to upsert a penalty setting
    async upsertPenaltySetting(prisma, penaltyType, maxDays, deductionType, amount) {
        const result = await prisma.penaltySetting.upsert({
            where: {
                penaltyType,
            },
            update: {
                maxDays,
                deductionType,
                amount: new client_1.Prisma.Decimal(amount),
            },
            create: {
                penaltyType,
                maxDays,
                deductionType,
                amount: new client_1.Prisma.Decimal(amount),
            },
        });
        // Convert Decimal to string for JSON response
        return {
            id: result.id,
            maxDays: result.maxDays,
            deductionType: result.deductionType,
            amount: result.amount.toString(),
        };
    }
};
exports.PenaltySettingsController = PenaltySettingsController;
exports.PenaltySettingsController = PenaltySettingsController = __decorate([
    (0, tsyringe_1.injectable)()
], PenaltySettingsController);
//# sourceMappingURL=penalty-settings.controller.js.map