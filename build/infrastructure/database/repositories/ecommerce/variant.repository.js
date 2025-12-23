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
exports.VariantRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let VariantRepository = class VariantRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("variant");
    }
    async createVariant(data, attributes) {
        try {
            await this.prisma.$transaction(async (tx) => {
                var _a;
                // Create the variant without attributes
                const variant = await tx.variant.create({
                    data: {
                        categoryId: data.categoryId,
                        variantTypes: data.variantTypes,
                        isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true,
                    },
                });
                // Add attributes if provided
                if (attributes && attributes.length > 0) {
                    await tx.variantAttribute.createMany({
                        data: attributes.map((attr) => ({
                            variantId: variant.id,
                            type: attr.type,
                            name: attr.name,
                            nameAr: attr.nameAr,
                            colorCode: attr.type === "color" ? attr.colorCode : null,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createVariant", error);
        }
    }
    async updateVariant(id, data) {
        try {
            const { attributes } = data, variantData = __rest(data, ["attributes"]);
            await this.prisma.$transaction(async (tx) => {
                // Update the variant without attributes
                await tx.variant.update({
                    where: { id },
                    data: variantData,
                });
                // Handle attributes if provided
                if (attributes && attributes.length > 0) {
                    // Delete existing attributes
                    await tx.variantAttribute.deleteMany({
                        where: { variantId: id },
                    });
                    // Add new attributes
                    await tx.variantAttribute.createMany({
                        data: attributes.map((attr) => ({
                            variantId: id,
                            type: attr.type,
                            name: attr.name,
                            nameAr: attr.nameAr,
                            colorCode: attr.type === "color" ? attr.colorCode : null,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("updateVariant", error);
        }
    }
    // Override findById to include attributes
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    attributes: true,
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findByCriteria(criteria) {
        try {
            return await this.prisma.variant.findMany({
                where: criteria.where,
                include: criteria.include || {
                    attributes: true,
                },
                orderBy: criteria.orderBy || {
                    createdAt: "desc",
                },
            });
        }
        catch (error) {
            this.handleError("findByCriteria", error);
        }
    }
};
exports.VariantRepository = VariantRepository;
exports.VariantRepository = VariantRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], VariantRepository);
//# sourceMappingURL=variant.repository.js.map