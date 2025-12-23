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
exports.ProductGroupRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let ProductGroupRepository = class ProductGroupRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("productGroupAssignment");
    }
    async assignProduct(data) {
        try {
            await this.prisma.$transaction(async (tx) => {
                // Verify the group product exists and has addOnGroup=true
                const groupProduct = await tx.product.findUnique({
                    where: { id: data.groupProductId },
                });
                if (!groupProduct) {
                    throw new ApplicationError_1.ApplicationError("Group product not found", 404);
                }
                if (!groupProduct.addOnGroup) {
                    throw new ApplicationError_1.ApplicationError("Product is not marked as a group product", 400);
                }
                // Verify the assigned product exists
                const assignedProduct = await tx.product.findUnique({
                    where: { id: data.assignedProductId },
                });
                if (!assignedProduct) {
                    throw new ApplicationError_1.ApplicationError("Assigned product not found", 404);
                }
                // Check if the assignment already exists
                const existingAssignment = await tx.productGroupAssignment.findUnique({
                    where: {
                        groupProductId_assignedProductId: {
                            groupProductId: data.groupProductId,
                            assignedProductId: data.assignedProductId,
                        },
                    },
                });
                if (existingAssignment) {
                    throw new ApplicationError_1.ApplicationError("Product is already assigned to this group", 409);
                }
                // Create the assignment
                await tx.productGroupAssignment.create({
                    data: {
                        groupProductId: data.groupProductId,
                        assignedProductId: data.assignedProductId,
                    },
                });
            });
        }
        catch (error) {
            this.handleError("assignProduct", error);
        }
    }
    async removeAssignment(data) {
        try {
            const assignment = await this.model.findUnique({
                where: { id: data.assignmentId },
            });
            if (!assignment) {
                throw new ApplicationError_1.ApplicationError("Assignment not found", 404);
            }
            await this.model.delete({
                where: { id: data.assignmentId },
            });
        }
        catch (error) {
            this.handleError("removeAssignment", error);
        }
    }
    async getGroupProducts() {
        try {
            const products = await this.prisma.product.findMany({
                where: {
                    addOnGroup: true,
                    isActive: true,
                },
                select: {
                    id: true,
                    name: true,
                    _count: {
                        select: {
                            groupAssignments: true,
                        },
                    },
                },
                orderBy: {
                    name: "asc",
                },
            });
            return products;
        }
        catch (error) {
            this.handleError("getGroupProducts", error);
        }
    }
    async getGroupProductDetails(groupProductId) {
        try {
            const groupProduct = await this.prisma.product.findUnique({
                where: {
                    id: groupProductId,
                    addOnGroup: true,
                },
                include: {
                    groupAssignments: {
                        include: {
                            assignedProduct: {
                                select: {
                                    id: true,
                                    name: true,
                                    price: true,
                                    images: true,
                                    type: true,
                                },
                            },
                        },
                    },
                },
            });
            if (!groupProduct) {
                throw new ApplicationError_1.ApplicationError("Group product not found", 404);
            }
            return groupProduct;
        }
        catch (error) {
            this.handleError("getGroupProductDetails", error);
        }
    }
    // Override findById to include related entities
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    groupProduct: true,
                    assignedProduct: true,
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    // Custom method to find assignments by group product ID
    async findByGroupProductId(groupProductId) {
        try {
            const assignments = await this.model.findMany({
                where: { groupProductId },
                include: {
                    assignedProduct: {
                        include: {
                            images: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
            return assignments;
        }
        catch (error) {
            this.handleError("findByGroupProductId", error);
        }
    }
};
exports.ProductGroupRepository = ProductGroupRepository;
exports.ProductGroupRepository = ProductGroupRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], ProductGroupRepository);
//# sourceMappingURL=product-group.repository.js.map