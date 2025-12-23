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
exports.RoleRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let RoleRepository = class RoleRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("role");
    }
    async createRole(data) {
        try {
            const result = await this.prisma.role.create({
                data: {
                    name: data.name,
                    isActive: true,
                    permissions: {
                        create: data.permissions.map((permission) => ({
                            moduleId: permission.moduleId,
                            canView: permission.canView,
                            canAdd: permission.canAdd,
                            canEdit: permission.canEdit,
                            canDelete: permission.canDelete,
                        })),
                    },
                },
                include: {
                    permissions: {
                        include: {
                            module: true,
                        },
                    },
                },
            });
            return result;
        }
        catch (error) {
            this.handleError("createRole", error);
        }
    }
    async updateRole(id, data) {
        var _a;
        try {
            const result = await this.prisma.role.update({
                where: { id },
                data: {
                    name: data.name,
                    isActive: data.isActive,
                    permissions: {
                        // First delete existing permissions
                        deleteMany: {},
                        // Then create new ones
                        create: (_a = data.permissions) === null || _a === void 0 ? void 0 : _a.map((permission) => ({
                            moduleId: permission.moduleId,
                            canView: permission.canView,
                            canAdd: permission.canAdd,
                            canEdit: permission.canEdit,
                            canDelete: permission.canDelete,
                        })),
                    },
                },
                include: {
                    permissions: {
                        include: {
                            module: true,
                        },
                    },
                },
            });
            return result;
        }
        catch (error) {
            this.handleError("updateRole", error);
        }
    }
    async findWithPermissions(id) {
        try {
            return await this.model.findUnique({
                where: { id },
                include: {
                    permissions: {
                        include: {
                            module: true,
                        },
                    },
                },
            });
        }
        catch (error) {
            this.handleError("findWithPermissions", error);
        }
    }
    async getAllRoles(params) {
        return this.findAll(params);
    }
};
exports.RoleRepository = RoleRepository;
exports.RoleRepository = RoleRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], RoleRepository);
//# sourceMappingURL=role.repository.js.map