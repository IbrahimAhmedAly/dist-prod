"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppConfigurationController = void 0;
const tsyringe_1 = require("tsyringe");
const database_1 = require("../../../infrastructure/database");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const zod_1 = require("zod");
// Validation schema for update request
const updateAppConfigSchema = zod_1.z
    .object({
    headerSection: zod_1.z.boolean().optional(),
    cardsSection: zod_1.z.boolean().optional(),
    packageSection: zod_1.z.boolean().optional(),
})
    .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
});
let AppConfigurationController = class AppConfigurationController {
    constructor() {
        /**
         * Get application configuration
         */
        this.getAppConfiguration = async (_req, res) => {
            try {
                // Try to find existing configuration
                let config = await database_1.prismaService.prisma.appConfiguration.findFirst();
                // If no configuration exists, create default one
                if (!config) {
                    config = await database_1.prismaService.prisma.appConfiguration.create({
                        data: {
                            headerSection: true,
                            cardsSection: true,
                            packageSection: true,
                        },
                    });
                }
                success_interceptor_1.SuccessInterceptor.send(res, config, "App configuration retrieved successfully");
            }
            catch (error) {
                console.error("Error fetching app configuration:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve app configuration", 500, undefined, error);
            }
        };
        /**
         * Update application configuration
         */
        this.updateAppConfiguration = async (req, res) => {
            var _a, _b, _c;
            try {
                // Validate request body
                const validationResult = updateAppConfigSchema.safeParse(req.body);
                if (!validationResult.success) {
                    error_interceptor_1.ErrorInterceptor.send(res, validationResult.error.message, 400);
                    return;
                }
                const updateData = validationResult.data;
                // Find existing configuration
                const existingConfig = await database_1.prismaService.prisma.appConfiguration.findFirst();
                let updatedConfig;
                // Update or create configuration
                if (existingConfig) {
                    updatedConfig = await database_1.prismaService.prisma.appConfiguration.update({
                        where: { id: existingConfig.id },
                        data: updateData,
                    });
                }
                else {
                    // If no configuration exists, create with defaults for missing fields
                    updatedConfig = await database_1.prismaService.prisma.appConfiguration.create({
                        data: {
                            headerSection: (_a = updateData.headerSection) !== null && _a !== void 0 ? _a : true,
                            cardsSection: (_b = updateData.cardsSection) !== null && _b !== void 0 ? _b : true,
                            packageSection: (_c = updateData.packageSection) !== null && _c !== void 0 ? _c : true,
                        },
                    });
                }
                success_interceptor_1.SuccessInterceptor.send(res, updatedConfig, "App configuration updated successfully");
            }
            catch (error) {
                console.error("Error updating app configuration:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to update app configuration", 500, undefined, error);
            }
        };
    }
};
exports.AppConfigurationController = AppConfigurationController;
exports.AppConfigurationController = AppConfigurationController = __decorate([
    (0, tsyringe_1.injectable)()
], AppConfigurationController);
//# sourceMappingURL=app-configuration.controller.js.map