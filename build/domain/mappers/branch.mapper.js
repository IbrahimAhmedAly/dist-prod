"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BranchMapper = void 0;
class BranchMapper {
    static toDto(entity, gates) {
        return {
            id: entity.id,
            name: entity.name,
            branchId: entity.branchId,
            branchNo: entity.branchNo,
            address: entity.address,
            email: entity.email,
            phoneNumber: entity.phoneNumber,
            noOfGates: entity.noOfGates,
            organization: {
                id: entity.organization.id,
                name: entity.organization.legalName,
            },
            manager: entity.manager
                ? {
                    id: entity.manager.id,
                    name: entity.manager.name,
                }
                : null,
            workShift: {
                id: entity.workShift.id,
                name: entity.workShift.name,
            },
            isActive: entity.isActive,
            gates: gates.map((gate) => ({
                id: gate.id,
                gateNumber: gate.gateNumber,
                gateName: gate.gateName,
            })),
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoList(entities, gatesMap) {
        return entities.map((entity) => this.toDto(entity, gatesMap[entity.id] || []));
    }
}
exports.BranchMapper = BranchMapper;
//# sourceMappingURL=branch.mapper.js.map