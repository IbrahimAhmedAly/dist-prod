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
exports.HallService = void 0;
const tsyringe_1 = require("tsyringe");
const hall_repository_1 = require("@/infrastructure/database/repositories/admin/hall.repository");
const branch_repository_1 = require("@/infrastructure/database/repositories/admin/branch.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const gender_enum_1 = require("@/domain/enums/gender.enum");
let HallService = class HallService {
    constructor(hallRepository, branchRepository // EmployeeRepository removed since we no longer need coach
    ) {
        this.hallRepository = hallRepository;
        this.branchRepository = branchRepository;
    }
    validateDays(days) {
        const uniqueDays = new Set(days);
        if (uniqueDays.size !== days.length) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.hall.errors.duplicateDays);
        }
        for (const day of days) {
            if (day < 1 || day > 7) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.hall.errors.invalidDayRange);
            }
        }
    }
    async createHall(data) {
        // Additional validation for TIME_SLOT gender
        if (data.gender === gender_enum_1.Gender.TIME_SLOT) {
            // Ensure all hall classes have gender specified
            const missingGender = data.hallClasses.some((hallClass) => hallClass.gender === undefined);
            if (missingGender) {
                throw new ApplicationError_1.ApplicationError("Gender is required in per time slot type", 400);
            }
        }
        await this.hallRepository.createHallWithClasses(data);
    }
    async updateHall(id, data) {
        // Get existing hall to check if we need to validate gender changes
        const existingHall = await this.hallRepository.getHallWithDetails(id);
        if (!existingHall) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.hall.errors.notFound, 404);
        }
        // Check if we're updating to TIME_SLOT gender or if it's already TIME_SLOT
        const isTimeSlot = data.gender === gender_enum_1.Gender.TIME_SLOT ||
            (data.gender === undefined && existingHall.gender === gender_enum_1.Gender.TIME_SLOT);
        if (isTimeSlot && data.hallClasses) {
            // Ensure all hall classes have gender specified
            const missingGender = data.hallClasses.some((hallClass) => hallClass.gender === undefined);
            if (missingGender) {
                throw new ApplicationError_1.ApplicationError("Gender is required in per time slot type", 400);
            }
        }
        await this.hallRepository.updateHallWithClasses(id, data);
    }
    async deleteHall(id) {
        const hall = await this.hallRepository.findById(id);
        if (!hall) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.hall.errors.notFound);
        }
        await this.hallRepository.delete(id);
    }
    async getHalls(page, limit) {
        return await this.hallRepository.getHallsWithRelations(page, limit);
    }
    async getHallById(id) {
        const hall = await this.hallRepository.getHallWithDetails(id);
        if (!hall) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.hall.errors.notFound);
        }
        return hall;
    }
    async getHallsByProgramType(programType, page, limit, filters) {
        return await this.hallRepository.getHallsByProgramType(programType, page, limit, filters);
    }
    validateTimeRanges(data) {
        var _a;
        const mainTimeFrom = this.timeToMinutes(data.timeFrom);
        const mainTimeTo = this.timeToMinutes(data.timeTo);
        if (mainTimeFrom >= mainTimeTo) {
            throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.hall.errors.invalidTimeRange);
        }
        (_a = data.hallClasses) === null || _a === void 0 ? void 0 : _a.forEach((cls, index) => {
            const classTimeFrom = this.timeToMinutes(cls.timeFrom);
            const classTimeTo = this.timeToMinutes(cls.timeTo);
            if (classTimeFrom >= classTimeTo) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.hall.errors.invalidClassTimeRange(index + 1));
            }
            if (classTimeFrom < mainTimeFrom || classTimeTo > mainTimeTo) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.hall.errors.classTimeOutOfRange(index + 1));
            }
        });
    }
    timeToMinutes(time) {
        const [hours, minutes] = time.split(":").map(Number);
        return hours * 60 + minutes;
    }
};
exports.HallService = HallService;
exports.HallService = HallService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("HallRepository")),
    __param(1, (0, tsyringe_1.inject)("BranchRepository")),
    __metadata("design:paramtypes", [hall_repository_1.HallRepository,
        branch_repository_1.BranchRepository // EmployeeRepository removed since we no longer need coach
    ])
], HallService);
//# sourceMappingURL=hall.service.js.map