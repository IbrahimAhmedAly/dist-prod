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
exports.BranchRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let BranchRepository = class BranchRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("branch");
    }
    generateBranchId() {
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        return `KW${randomNum}`;
    }
    async createBranchWithGates(data) {
        const { gates, isActive = true } = data, restBranchData = __rest(data, ["gates", "isActive"]);
        try {
            return await this.prisma.$transaction(async (prisma) => {
                const branchId = this.generateBranchId();
                const branch = await prisma.branch.create({
                    data: Object.assign(Object.assign({}, restBranchData), { branchId,
                        isActive }),
                });
                if (gates === null || gates === void 0 ? void 0 : gates.length) {
                    await prisma.branchGate.createMany({
                        data: gates.map((gate) => (Object.assign(Object.assign({}, gate), { branchId: branch.id }))),
                    });
                }
                return branch;
            });
        }
        catch (error) {
            this.handleError("createBranchWithGates", error);
        }
    }
    async updateBranchWithGates(id, data) {
        const { gates } = data, branchData = __rest(data, ["gates"]);
        try {
            return await this.prisma.$transaction(async (prisma) => {
                if (gates) {
                    await prisma.branchGate.deleteMany({
                        where: { branchId: id },
                    });
                    await prisma.branchGate.createMany({
                        data: gates.map((gate) => (Object.assign(Object.assign({}, gate), { branchId: id }))),
                    });
                }
                return await this.update(id, branchData);
            });
        }
        catch (error) {
            this.handleError("updateBranchWithGates", error);
        }
    }
    async getBranchWithGates(id) {
        try {
            const branch = await this.findById(id);
            if (!branch) {
                throw new Error("Branch not found");
            }
            const gates = await this.prisma.branchGate.findMany({
                where: { branchId: id },
            });
            return [branch, gates];
        }
        catch (error) {
            this.handleError("getBranchWithGates", error);
        }
    }
    async getAllBranchesWithGates() {
        try {
            const branches = await this.prisma.branch.findMany({
                orderBy: { createdAt: "desc" },
                include: {
                    organization: {
                        select: {
                            id: true,
                            legalName: true,
                        },
                    },
                    manager: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                    workShift: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            const gates = await this.prisma.branchGate.findMany();
            return [branches, gates];
        }
        catch (error) {
            this.handleError("getAllBranchesWithGates", error);
        }
    }
};
exports.BranchRepository = BranchRepository;
exports.BranchRepository = BranchRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], BranchRepository);
//# sourceMappingURL=branch.repository.js.map