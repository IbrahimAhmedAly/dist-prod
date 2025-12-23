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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkShiftService = void 0;
const tsyringe_1 = require("tsyringe");
const work_shift_repository_1 = require("@/infrastructure/database/repositories/admin/work-shift.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
let WorkShiftService = class WorkShiftService {
    constructor(workShiftRepository) {
        this.workShiftRepository = workShiftRepository;
    }
    async createWorkShift(data) {
        return this.workShiftRepository.createWorkShift(data);
    }
    async updateWorkShift(id, data) {
        const exists = await this.workShiftRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound("Work shift not found");
        }
        return this.workShiftRepository.updateWorkShift(id, data);
    }
    async deleteWorkShift(id) {
        const exists = await this.workShiftRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound("Work shift not found");
        }
        await this.workShiftRepository.delete(id);
    }
    async getAllWorkShifts() {
        return this.workShiftRepository.getAllWorkShifts();
    }
};
exports.WorkShiftService = WorkShiftService;
exports.WorkShiftService = WorkShiftService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("WorkShiftRepository")),
    __metadata("design:paramtypes", [work_shift_repository_1.WorkShiftRepository])
], WorkShiftService);
//# sourceMappingURL=work-shift.service.js.map