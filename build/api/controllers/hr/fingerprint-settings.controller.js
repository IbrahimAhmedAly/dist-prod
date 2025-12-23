"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FingerprintSettingsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const fingerprintSettingsMessages = {
    retrieved: {
        en: "Fingerprint settings retrieved successfully",
        ar: "تم استرجاع إعدادات البصمة بنجاح",
    },
    updated: {
        en: "Fingerprint settings updated successfully",
        ar: "تم تحديث إعدادات البصمة بنجاح",
    },
    errors: {
        notFound: {
            en: "Fingerprint settings not found",
            ar: "لم يتم العثور على إعدادات البصمة",
        },
        updateFailed: {
            en: "Failed to update fingerprint settings",
            ar: "فشل في تحديث إعدادات البصمة",
        },
        retrieveFailed: {
            en: "Failed to retrieve fingerprint settings",
            ar: "فشل في استرجاع إعدادات البصمة",
        },
    },
};
let FingerprintSettingsController = class FingerprintSettingsController {
    async getSettings(req, res) {
        const lang = res.locals.lang || "en";
        try {
            // Get the global settings
            let settings = await index_1.prismaService.prisma.fingerprintSettings.findFirst({
                where: {
                    isActive: true,
                },
                include: {
                    deductions: {
                        orderBy: {
                            delayingTimeMinutes: "asc",
                        },
                    },
                },
            });
            if (!settings) {
                settings = await index_1.prismaService.prisma.fingerprintSettings.create({
                    data: {
                        allowanceTimeMinutes: 0,
                        isActive: true,
                    },
                    include: {
                        deductions: {
                            orderBy: {
                                delayingTimeMinutes: "asc",
                            },
                        },
                    },
                });
            }
            success_interceptor_1.SuccessInterceptor.send(res, settings, fingerprintSettingsMessages.retrieved);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, fingerprintSettingsMessages.errors.retrieveFailed, 500, undefined, error);
            }
        }
    }
    async updateSettings(req, res) {
        const lang = res.locals.lang || "en";
        const { id } = req.params;
        const { allowanceTimeMinutes, deductions, isActive } = req.body;
        try {
            // Check if settings exist
            const existingSettings = await index_1.prismaService.prisma.fingerprintSettings.findUnique({
                where: { id },
                include: { deductions: true },
            });
            if (!existingSettings) {
                throw new ApplicationError_1.ApplicationError(fingerprintSettingsMessages.errors.notFound, 404);
            }
            // Start a transaction for updating settings and deductions
            const updatedSettings = await index_1.prismaService.prisma.$transaction(async (prisma) => {
                // Update the main settings
                const settings = await prisma.fingerprintSettings.update({
                    where: { id },
                    data: {
                        allowanceTimeMinutes: allowanceTimeMinutes !== undefined
                            ? allowanceTimeMinutes
                            : undefined,
                        isActive: isActive !== undefined ? isActive : undefined,
                    },
                });
                // Handle deductions if provided
                if (deductions && Array.isArray(deductions)) {
                    // Delete existing deductions
                    await prisma.fingerprintDeduction.deleteMany({
                        where: { fingerprintSettingsId: id },
                    });
                    // Create new deductions
                    const deductionPromises = deductions.map((deduction) => prisma.fingerprintDeduction.create({
                        data: {
                            fingerprintSettingsId: id,
                            delayingTimeMinutes: deduction.delayingTimeMinutes,
                            occurrence: deduction.occurrence,
                            deductionPercentage: deduction.deductionPercentage,
                        },
                    }));
                    await Promise.all(deductionPromises);
                }
                // Fetch the updated settings with deductions
                return prisma.fingerprintSettings.findUnique({
                    where: { id },
                    include: {
                        deductions: {
                            orderBy: {
                                delayingTimeMinutes: "asc",
                            },
                        },
                    },
                });
            });
            success_interceptor_1.SuccessInterceptor.send(res, updatedSettings, fingerprintSettingsMessages.updated);
        }
        catch (error) {
            if (error instanceof ApplicationError_1.ApplicationError) {
                error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
            }
            else {
                error_interceptor_1.ErrorInterceptor.send(res, fingerprintSettingsMessages.errors.updateFailed, 500, undefined, error);
            }
        }
    }
};
exports.FingerprintSettingsController = FingerprintSettingsController;
exports.FingerprintSettingsController = FingerprintSettingsController = __decorate([
    (0, tsyringe_1.injectable)()
], FingerprintSettingsController);
//# sourceMappingURL=fingerprint-settings.controller.js.map