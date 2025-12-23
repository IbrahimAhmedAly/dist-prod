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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let UserRepository = class UserRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("user");
    }
    async findAllUsersClients(params) {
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
            if (userTypes && userTypes.length > 0) {
                where.userType = {
                    in: userTypes,
                };
            }
            // Handle platform filter (can be multiple)
            if (platforms && platforms.length > 0) {
                where.platform = {
                    in: platforms,
                };
            }
            // Handle search
            if (search) {
                where.OR = [
                    { name: { contains: search, mode: "insensitive" } },
                    { email: { contains: search, mode: "insensitive" } },
                    { phoneNumber: { contains: search, mode: "insensitive" } },
                ];
            }
            // Execute the queries
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where,
                    skip,
                    take,
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("findAllWithFilters", error);
            return [[], 0];
        }
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], UserRepository);
//# sourceMappingURL=user.repository.js.map