"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const tsyringe_1 = require("tsyringe");
const user_repository_1 = require("@/infrastructure/database/repositories/users/user.repository");
const user_mapper_1 = require("@/domain/mappers/user/user.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const index_1 = require("@/infrastructure/database/index");
let UserService = class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async deleteUser(id) {
        // Verify user exists
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.users.errors.notFound, 404);
        }
        // Delete the user
        await this.userRepository.delete(id);
    }
    async getUserById(id) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.users.errors.notFound, 404);
        }
        return user_mapper_1.UserMapper.toDetailDto(user);
    }
    async getAllUsers(params) {
        try {
            const { page = 1, limit = 10, search, userTypes, platforms, isActive, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where condition
            const where = {};
            // Handle active status
            if (isActive !== undefined) {
                where.isActive = isActive;
            }
            // Handle userType filter (can be multiple)
            if (userTypes) {
                // Convert string to array if needed
                const userTypesArray = Array.isArray(userTypes)
                    ? userTypes
                    : typeof userTypes === "string"
                        ? [userTypes]
                        : [];
                if (userTypesArray.length > 0) {
                    where.userType = {
                        in: userTypesArray,
                    };
                }
            }
            // Handle platform filter (can be multiple)
            if (platforms) {
                // Convert string to array if needed
                const platformsArray = Array.isArray(platforms)
                    ? platforms
                    : typeof platforms === "string"
                        ? [platforms]
                        : [];
                if (platformsArray.length > 0) {
                    where.platform = {
                        in: platformsArray,
                    };
                }
            }
            // Handle search
            if (search) {
                where.OR = [
                    { name: { contains: search, mode: "insensitive" } },
                    { email: { contains: search, mode: "insensitive" } },
                    { phoneNumber: { contains: search, mode: "insensitive" } },
                ];
            }
            console.log("Query where condition:", JSON.stringify(where, null, 2));
            // Execute the queries directly using prisma
            const [users, total] = await Promise.all([
                index_1.prismaService.prisma.user.findMany({
                    where,
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                index_1.prismaService.prisma.user.count({ where }),
            ]);
            // Map the users to DTOs
            const data = user_mapper_1.UserMapper.toListDtoArray(users);
            // Calculate pagination info
            const totalPages = Math.ceil(total / limit);
            return {
                data,
                pagination: {
                    page: Number(page),
                    limit: Number(limit),
                    totalItems: total,
                    totalPages,
                },
            };
        }
        catch (error) {
            console.error("Error in getAllUsers:", error);
            throw new ApplicationError_1.ApplicationError(messages_1.messages.users.errors.retrieveFailed, 500);
        }
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("UserRepository")),
    __metadata("design:paramtypes", [user_repository_1.UserRepository])
], UserService);
//# sourceMappingURL=user.service.js.map