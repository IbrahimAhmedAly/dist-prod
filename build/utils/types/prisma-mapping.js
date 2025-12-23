"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapPrismaToHallBasic = exports.mapPrismaToHallWithRelations = void 0;
const hall_enms_1 = require("@/domain/enums/hall.enms");
const mapPrismaToHallWithRelations = (prismaHall) => ({
    id: prismaHall.id,
    name: prismaHall.name,
    hallNo: prismaHall.hallNo,
    programType: prismaHall.programType,
    branchId: prismaHall.branchId,
    gender: prismaHall.gender,
    timeFrom: prismaHall.timeFrom,
    timeTo: prismaHall.timeTo,
    numberOfClasses: prismaHall.numberOfClasses,
    enableCapacity: prismaHall.enableCapacity,
    capacity: prismaHall.capacity || undefined,
    capacityAssumption: prismaHall.capacityAssumption || undefined,
    days: prismaHall.days,
    classification: prismaHall.classification,
    status: prismaHall.status,
    hallType: prismaHall.hallType || hall_enms_1.HallType.SINGLE,
    isActive: prismaHall.isActive,
    createdAt: prismaHall.createdAt,
    updatedAt: prismaHall.updatedAt,
    branch: prismaHall.branch,
    hallClasses: prismaHall.hallClasses,
});
exports.mapPrismaToHallWithRelations = mapPrismaToHallWithRelations;
const mapPrismaToHallBasic = (prismaHall) => ({
    id: prismaHall.id,
    name: prismaHall.name,
    hallNo: prismaHall.hallNo,
    programType: prismaHall.programType,
    branchId: prismaHall.branchId,
    gender: prismaHall.gender,
    timeFrom: prismaHall.timeFrom,
    timeTo: prismaHall.timeTo,
    numberOfClasses: prismaHall.numberOfClasses,
    enableCapacity: prismaHall.enableCapacity,
    capacity: prismaHall.capacity || undefined,
    capacityAssumption: prismaHall.capacityAssumption || undefined,
    days: prismaHall.days,
    classification: prismaHall.classification,
    status: prismaHall.status,
    hallType: prismaHall.hallType || hall_enms_1.HallType.SINGLE,
    isActive: prismaHall.isActive,
    createdAt: prismaHall.createdAt,
    updatedAt: prismaHall.updatedAt,
    branch: prismaHall.branch,
});
exports.mapPrismaToHallBasic = mapPrismaToHallBasic;
//# sourceMappingURL=prisma-mapping.js.map