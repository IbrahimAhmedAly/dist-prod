"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HRSalarySettingsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const hrSalarySettingsMessages = {
    retrieved: {
        en: "HR Salary Settings retrieved successfully",
        ar: "تم استرجاع إعدادات الرواتب بنجاح",
    },
    updated: {
        en: "HR Salary Settings updated successfully",
        ar: "تم تحديث إعدادات الرواتب بنجاح",
    },
    errors: {
        retrieveFailed: {
            en: "Failed to retrieve HR Salary Settings",
            ar: "فشل في استرجاع إعدادات الرواتب",
        },
        updateFailed: {
            en: "Failed to update HR Salary Settings",
            ar: "فشل في تحديث إعدادات الرواتب",
        },
        invalidInput: {
            en: "Invalid input data",
            ar: "بيانات إدخال غير صالحة",
        },
    },
};
let HRSalarySettingsController = class HRSalarySettingsController {
    async getHRSalarySettings(req, res) {
        const lang = res.locals.lang || "en";
        try {
            // Get the settings or create default if none exists
            let settings = await index_1.prismaService.prisma.hRSalarySettings.findFirst();
            // If no settings exist yet, create default settings
            if (!settings) {
                settings = await index_1.prismaService.prisma.hRSalarySettings.create({
                    data: {
                        wageEmployeeDays: 26,
                        payrollEmployeeDays: 30,
                    },
                });
            }
            success_interceptor_1.SuccessInterceptor.send(res, settings, hrSalarySettingsMessages.retrieved);
        }
        catch (error) {
            error_interceptor_1.ErrorInterceptor.send(res, hrSalarySettingsMessages.errors.retrieveFailed, 500, undefined, error);
        }
    }
    async updateHRSalarySettings(req, res) {
        const lang = res.locals.lang || "en";
        const { wageEmployeeDays, payrollEmployeeDays } = req.body;
        try {
            // Input validation
            if (wageEmployeeDays === undefined ||
                payrollEmployeeDays === undefined ||
                !Number.isInteger(wageEmployeeDays) ||
                !Number.isInteger(payrollEmployeeDays) ||
                wageEmployeeDays <= 0 ||
                payrollEmployeeDays <= 0) {
                throw new ApplicationError_1.ApplicationError(hrSalarySettingsMessages.errors.invalidInput, 400);
            }
            // Get existing settings ID or create if none exists
            let settings = await index_1.prismaService.prisma.hRSalarySettings.findFirst();
            if (!settings) {
                // Instead of creating, return an error
                throw new ApplicationError_1.ApplicationError({
                    en: "Salary settings not found. Please try again or contact support.",
                    ar: "لم يتم العثور على إعدادات الرواتب. يرجى المحاولة مرة أخرى أو الاتصال بالدعم.",
                }, 404);
            }
            else {
                // Update existing settings
                settings = await index_1.prismaService.prisma.hRSalarySettings.update({
                    where: { id: settings.id },
                    data: {
                        wageEmployeeDays,
                        payrollEmployeeDays,
                    },
                });
            }
            success_interceptor_1.SuccessInterceptor.send(res, settings, hrSalarySettingsMessages.updated);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, hrSalarySettingsMessages.errors.updateFailed, 500, undefined, error);
            }
        }
    }
};
exports.HRSalarySettingsController = HRSalarySettingsController;
exports.HRSalarySettingsController = HRSalarySettingsController = __decorate([
    (0, tsyringe_1.injectable)()
], HRSalarySettingsController);
//# sourceMappingURL=salary-settings.controller.js.map