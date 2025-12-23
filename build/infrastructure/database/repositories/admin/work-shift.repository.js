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
exports.WorkShiftRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let WorkShiftRepository = class WorkShiftRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("workShift");
    }
    async createWorkShift(data) {
        try {
            return await this.model.create({
                data: {
                    name: data.name,
                    allowanceTime: data.allowanceTime,
                    times: {
                        create: data.times.map((time) => ({
                            timeFrom: time.timeFrom,
                            timeTo: time.timeTo,
                        })),
                    },
                },
                include: {
                    times: true,
                },
            });
        }
        catch (error) {
            this.handleError("createWorkShift", error);
        }
    }
    async updateWorkShift(id, data) {
        try {
            return await this.model.update({
                where: { id },
                data: Object.assign(Object.assign(Object.assign(Object.assign({}, (data.name && { name: data.name })), (data.allowanceTime && { allowanceTime: data.allowanceTime })), (typeof data.isActive === "boolean" && {
                    isActive: data.isActive,
                })), (data.times && {
                    times: {
                        deleteMany: {},
                        create: data.times.map((time) => ({
                            timeFrom: time.timeFrom,
                            timeTo: time.timeTo,
                        })),
                    },
                })),
                include: {
                    times: true,
                },
            });
        }
        catch (error) {
            this.handleError("updateWorkShift", error);
        }
    }
    async getAllWorkShifts() {
        try {
            const shifts = await this.model.findMany({
                include: {
                    times: true,
                },
            });
            return shifts.map((shift) => ({
                id: shift.id,
                name: shift.name,
                allowanceTime: shift.allowanceTime,
                isActive: shift.isActive,
                times: shift.times.map((time) => ({
                    timeFrom: time.timeFrom,
                    timeTo: time.timeTo,
                })),
            }));
        }
        catch (error) {
            this.handleError("getAllWorkShifts", error);
        }
    }
};
exports.WorkShiftRepository = WorkShiftRepository;
exports.WorkShiftRepository = WorkShiftRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], WorkShiftRepository);
//# sourceMappingURL=work-shift.repository.js.map