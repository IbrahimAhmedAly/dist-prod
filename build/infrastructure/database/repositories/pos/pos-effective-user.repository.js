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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.POSEffectiveUserRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let POSEffectiveUserRepository = class POSEffectiveUserRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("pOSEffectiveUser");
    }
    async createEffectiveUser(data) {
        var _a;
        try {
            const { confirmPassword, hashedPassword } = data, userData = __rest(data, ["confirmPassword", "hashedPassword"]);
            const user = await this.model.create({
                data: Object.assign(Object.assign({}, userData), { password: hashedPassword, isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true }),
            });
            return user.id;
        }
        catch (error) {
            this.handleError("createEffectiveUser", error);
        }
    }
    async updateEffectiveUser(id, data) {
        try {
            const { confirmPassword, hashedPassword } = data, updateData = __rest(data, ["confirmPassword", "hashedPassword"]);
            await this.model.update({
                where: { id },
                data: Object.assign(Object.assign({}, updateData), (hashedPassword && { password: hashedPassword })),
            });
        }
        catch (error) {
            this.handleError("updateEffectiveUser", error);
        }
    }
    async findById(id) {
        try {
            const includeClause = {
                employee: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                pos: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            };
            const user = await this.model.findUnique({
                where: { id },
                include: includeClause,
            });
            return user;
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findAllWithRelations(params) {
        try {
            const { page = 1, limit = 10, search, searchFields = ["email", "phoneNumber", "username"], filters = {}, orderBy, } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where clause
            let whereClause = Object.assign({}, filters);
            if (search) {
                const searchConditions = searchFields.map((field) => ({
                    [field]: {
                        contains: search,
                        mode: "insensitive",
                    },
                }));
                // Also search in employee name and POS name
                searchConditions.push({
                    employee: {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                }, {
                    pos: {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                });
                whereClause.OR = searchConditions;
            }
            // Build include clause
            const includeClause = {
                employee: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                pos: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            };
            // Get total count and items
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderBy || { createdAt: "desc" },
                    include: includeClause,
                }),
                this.model.count({ where: whereClause }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("findAllWithRelations", error);
            return [[], 0];
        }
    }
    // Check if email or username already exists
    async checkExistingUser(data) {
        try {
            const { email, username, id } = data;
            if (email) {
                const existingEmail = await this.model.findFirst({
                    where: Object.assign({ email }, (id && { id: { not: id } })),
                });
                if (existingEmail) {
                    return { exists: true, field: "email" };
                }
            }
            if (username) {
                const existingUsername = await this.model.findFirst({
                    where: Object.assign({ username }, (id && { id: { not: id } })),
                });
                if (existingUsername) {
                    return { exists: true, field: "username" };
                }
            }
            return { exists: false };
        }
        catch (error) {
            this.handleError("checkExistingUser", error);
        }
    }
};
exports.POSEffectiveUserRepository = POSEffectiveUserRepository;
exports.POSEffectiveUserRepository = POSEffectiveUserRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], POSEffectiveUserRepository);
//# sourceMappingURL=pos-effective-user.repository.js.map