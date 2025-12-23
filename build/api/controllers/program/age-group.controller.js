"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgeGroupSettingController = void 0;
const tsyringe_1 = require("tsyringe");
const database_1 = require("../../../infrastructure/database");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const zod_1 = require("zod");
const ageGroupValidator = zod_1.z
    .object({
    fromAge: zod_1.z.string().min(1, "From age is required"),
    toAge: zod_1.z.string().min(1, "To age is required"),
    acceptedYears: zod_1.z
        .array(zod_1.z.number().int().min(0))
        .min(1, "At least one accepted year is required"),
    isActive: zod_1.z.boolean().optional().default(true),
})
    .refine((data) => {
    // Extract numeric values from fromAge and toAge for validation
    const fromAgeNum = parseInt(data.fromAge);
    const toAgeNum = parseInt(data.toAge);
    // Check if fromAge and toAge are valid numbers
    if (isNaN(fromAgeNum) || isNaN(toAgeNum)) {
        return false;
    }
    // Check if ages are within reasonable range (0-15)
    if (fromAgeNum < 0 || fromAgeNum > 15 || toAgeNum < 0 || toAgeNum > 15) {
        return false;
    }
    // Check if fromAge is less than or equal to toAge
    return fromAgeNum <= toAgeNum;
}, {
    message: "Age range is invalid. Ages should be between 0-15 and 'from' age should be less than or equal to 'to' age.",
});
let AgeGroupSettingController = class AgeGroupSettingController {
    constructor() {
        /**
         * Create a new age group setting
         */
        this.createAgeGroupSetting = async (req, res) => {
            try {
                const validationResult = ageGroupValidator.safeParse(req.body);
                if (!validationResult.success) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Validation failed", 400, validationResult.error.errors);
                    return;
                }
                const { fromAge, toAge, acceptedYears, isActive } = validationResult.data;
                const ageGroupSetting = await database_1.prismaService.prisma.ageGroupSetting.create({
                    data: {
                        fromAge,
                        toAge,
                        acceptedYears,
                        isActive,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { data: ageGroupSetting }, "Age group setting created successfully", 201);
            }
            catch (error) {
                console.error("Error creating age group setting:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to create age group setting", 500, undefined, error);
            }
        };
        /**
         * Get a list of age group settings
         */
        this.getAllAgeGroupSettings = async (req, res) => {
            try {
                const { isActive } = req.query;
                // Build the where clause based on query parameters
                const where = {};
                if (isActive !== undefined) {
                    where.isActive = isActive === "true";
                }
                const ageGroupSettings = await database_1.prismaService.prisma.ageGroupSetting.findMany({
                    where,
                    orderBy: {
                        createdAt: "desc",
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, {
                    data: ageGroupSettings,
                }, "All age group settings retrieved successfully");
            }
            catch (error) {
                console.error("Error fetching age group settings:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve age group settings", 500, undefined, error);
            }
        };
        /**
         * Get a single age group setting by ID
         */
        this.getAgeGroupSettingById = async (req, res) => {
            try {
                const { id } = req.params;
                const ageGroupSetting = await database_1.prismaService.prisma.ageGroupSetting.findUnique({
                    where: { id },
                });
                if (!ageGroupSetting) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Age group setting not found", 404);
                    return;
                }
                success_interceptor_1.SuccessInterceptor.send(res, { data: ageGroupSetting }, "Age group setting retrieved successfully");
            }
            catch (error) {
                console.error("Error fetching age group setting:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve age group setting", 500, undefined, error);
            }
        };
        /**
         * Update an age group setting
         */
        this.updateAgeGroupSetting = async (req, res) => {
            try {
                const { id } = req.params;
                const validationResult = ageGroupValidator.safeParse(req.body);
                if (!validationResult.success) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Validation failed", 400, validationResult.error.errors);
                    return;
                }
                // Check if the age group setting exists
                const existingAgeGroupSetting = await database_1.prismaService.prisma.ageGroupSetting.findUnique({
                    where: { id },
                });
                if (!existingAgeGroupSetting) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Age group setting not found", 404);
                    return;
                }
                const { fromAge, toAge, acceptedYears, isActive } = validationResult.data;
                const updatedAgeGroupSetting = await database_1.prismaService.prisma.ageGroupSetting.update({
                    where: { id },
                    data: {
                        fromAge,
                        toAge,
                        acceptedYears,
                        isActive,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { data: updatedAgeGroupSetting }, "Age group setting updated successfully");
            }
            catch (error) {
                console.error("Error updating age group setting:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to update age group setting", 500, undefined, error);
            }
        };
        /**
         * Delete an age group setting
         */
        this.deleteAgeGroupSetting = async (req, res) => {
            try {
                const { id } = req.params;
                // Check if the age group setting exists
                const existingAgeGroupSetting = await database_1.prismaService.prisma.ageGroupSetting.findUnique({
                    where: { id },
                });
                if (!existingAgeGroupSetting) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Age group setting not found", 404);
                    return;
                }
                await database_1.prismaService.prisma.ageGroupSetting.delete({
                    where: { id },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, "Age group setting deleted successfully");
            }
            catch (error) {
                console.error("Error deleting age group setting:", error);
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to delete age group setting", 500, undefined, error);
            }
        };
    }
};
exports.AgeGroupSettingController = AgeGroupSettingController;
exports.AgeGroupSettingController = AgeGroupSettingController = __decorate([
    (0, tsyringe_1.injectable)()
], AgeGroupSettingController);
//# sourceMappingURL=age-group.controller.js.map