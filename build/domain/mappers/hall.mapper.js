"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HallMapper = void 0;
class HallMapper {
    static toDto(hall) {
        return {
            id: hall.id,
            name: hall.name,
            hallNo: hall.hallNo,
            branch: {
                id: hall.branch.id,
                name: hall.branch.name,
            },
            programType: hall.programType,
            gender: hall.gender,
            capacity: hall.capacity,
            capacityAssumption: hall.capacityAssumption,
            status: hall.status,
            hallType: hall.hallType,
            isActive: hall.isActive,
            createdAt: hall.createdAt,
        };
    }
    static toDetailDto(hall) {
        var _a, _b;
        return Object.assign(Object.assign({}, this.toDto(hall)), { timeFrom: hall.timeFrom, timeTo: hall.timeTo, numberOfClasses: hall.numberOfClasses, hallClasses: (_b = (_a = hall.hallClasses) === null || _a === void 0 ? void 0 : _a.map((cls) => ({
                id: cls.id,
                classNumber: cls.classNumber,
                timeFrom: cls.timeFrom,
                timeTo: cls.timeTo,
                gender: cls.gender,
            }))) !== null && _b !== void 0 ? _b : [], enableCapacity: hall.enableCapacity, days: hall.days, classification: hall.classification });
    }
    static toSelectDto(hall) {
        return {
            id: hall.id,
            name: hall.name,
            programType: hall.programType,
            hallType: hall.hallType,
        };
    }
    static toSelectDtoList(halls) {
        return halls.map((hall) => this.toSelectDto(hall));
    }
    static toDtoList(halls) {
        return halls.map((hall) => this.toDto(hall));
    }
}
exports.HallMapper = HallMapper;
//# sourceMappingURL=hall.mapper.js.map