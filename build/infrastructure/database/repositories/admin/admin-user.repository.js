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
exports.AdminUserRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const password_util_1 = require("@/utils/auth/password.util");
let AdminUserRepository = class AdminUserRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("adminUser");
    }
    async createAdminUser(data) {
        try {
            const hashedPassword = await (0, password_util_1.hashPassword)(data.password);
            await this.prisma.$transaction(async (tx) => {
                var _a;
                // Create admin user with hashed password
                await tx.adminUser.create({
                    data: {
                        name: data.name,
                        email: data.email,
                        password: hashedPassword,
                        phoneNumber: data.phoneNumber,
                        roleId: data.roleId,
                        isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true,
                    },
                });
            });
        }
        catch (error) {
            this.handleError("createAdminUser", error);
        }
    }
    async updateAdminUser(id, data) {
        try {
            const updateData = Object.assign({}, data);
            // Hash password if provided
            if (data.password) {
                updateData.password = await (0, password_util_1.hashPassword)(data.password);
            }
            await this.prisma.$transaction(async (tx) => {
                // Update admin user
                await tx.adminUser.update({
                    where: { id },
                    data: updateData,
                });
            });
        }
        catch (error) {
            this.handleError("updateAdminUser", error);
        }
    }
    // Override findById to include role information
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    role: true,
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findByEmail(email) {
        try {
            return await this.prisma.adminUser.findUnique({
                where: { email },
            });
        }
        catch (error) {
            this.handleError("findByEmail", error);
        }
    }
    async getRoles(roleIds) {
        try {
            const roles = await this.prisma.role.findMany({
                where: {
                    id: {
                        in: roleIds,
                    },
                },
                select: {
                    id: true,
                    name: true,
                },
            });
            const rolesMap = new Map();
            roles.forEach((role) => {
                rolesMap.set(role.id, { id: role.id, name: role.name });
            });
            return rolesMap;
        }
        catch (error) {
            this.handleError("getRoles", error);
        }
    }
};
exports.AdminUserRepository = AdminUserRepository;
exports.AdminUserRepository = AdminUserRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], AdminUserRepository);
//# sourceMappingURL=admin-user.repository.js.map