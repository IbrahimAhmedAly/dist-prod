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
exports.EntertainmentProgramService = void 0;
// src/domain/services/program/entertainment-program.service.ts
const tsyringe_1 = require("tsyringe");
const entertainment_program_repository_1 = require("@/infrastructure/database/repositories/program/entertainment-program.repository");
const branch_repository_1 = require("@/infrastructure/database/repositories/admin/branch.repository");
const hall_repository_1 = require("@/infrastructure/database/repositories/admin/hall.repository");
const hall_class_repository_1 = require("@/infrastructure/database/repositories/admin/hall-class.repository");
const entertainment_subject_repository_1 = require("@/infrastructure/database/repositories/program/entertainment-subject.repository");
const entertainment_program_mapper_1 = require("@/domain/mappers/program/entertainment-program.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let EntertainmentProgramService = class EntertainmentProgramService {
    constructor(programRepository, branchRepository, hallRepository, hallClassRepository, entertainmentSubjectRepository) {
        this.programRepository = programRepository;
        this.branchRepository = branchRepository;
        this.hallRepository = hallRepository;
        this.hallClassRepository = hallClassRepository;
        this.entertainmentSubjectRepository = entertainmentSubjectRepository;
    }
    async createProgram(data) {
        // Validate branch exists
        const branch = await this.branchRepository.findById(data.branchId);
        if (!branch) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.branchNotFound, 404);
        }
        // Validate hall exists
        const hall = await this.hallRepository.findById(data.hallId);
        if (!hall) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.hallNotFound, 404);
        }
        // Validate dates
        const startDate = new Date(data.startDate);
        const endDate = new Date(data.endDate);
        if (startDate >= endDate) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.invalidDateRange, 400);
        }
        // Validate hall is available for the selected period
        const isHallAvailable = await this.programRepository.isHallAvailable(data.hallId, startDate, endDate);
        if (!isHallAvailable) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.hallNotAvailable, 400);
        }
        // Validate program groups (max 2, unique names)
        if (data.programGroups.length > 2) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.validation.maxGroupsExceeded, 400);
        }
        // Check for duplicate group names
        const groupNames = data.programGroups.map((g) => g.name);
        if (new Set(groupNames).size !== groupNames.length) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.invalidGroupConfiguration, 400);
        }
        // Validate each group has maximum 3 days
        for (const group of data.programGroups) {
            if (group.days.length > 3) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.validation.tooManyDays, 400);
            }
        }
        // Validate all entertainment subjects exist, check for duplicate subject/day combinations,
        // and ensure all subject days are included in program groups
        await this.validateSubjectAssignments(data.subjectAssignments, data.programGroups);
        // Validate all hall classes exist and belong to the selected hall
        await this.validateHallClasses(data.subjectAssignments, data.hallId);
        // Create the program with translations, groups, and subject assignments
        const programId = await this.programRepository.createWithDetails(data);
        return programId;
    }
    async updateProgram(id, data) {
        // Verify program exists
        const program = await this.programRepository.findById(id);
        if (!program) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.notFound, 404);
        }
        // Validate branch if provided
        if (data.branchId) {
            const branch = await this.branchRepository.findById(data.branchId);
            if (!branch) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.branchNotFound, 404);
            }
        }
        // Validate hall if provided
        if (data.hallId) {
            const hall = await this.hallRepository.findById(data.hallId);
            if (!hall) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.hallNotFound, 404);
            }
        }
        // Validate dates if both are provided
        if (data.startDate && data.endDate) {
            const startDate = new Date(data.startDate);
            const endDate = new Date(data.endDate);
            if (startDate >= endDate) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.invalidDateRange, 400);
            }
            // Check hall availability if hall or dates changed
            if (data.hallId || data.startDate || data.endDate) {
                const hallId = data.hallId || program.hallId;
                const isHallAvailable = await this.programRepository.isHallAvailable(hallId, startDate, endDate, id // Exclude current program from availability check
                );
                if (!isHallAvailable) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.hallNotAvailable, 400);
                }
            }
        }
        // When we're updating, we need to know which program groups to use for validation
        const programGroupsToValidate = data.programGroups || program.programGroups || [];
        // Validate program groups if provided
        if (data.programGroups) {
            // Check max groups
            if (data.programGroups.length > 2) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.validation.maxGroupsExceeded, 400);
            }
            // Check for duplicate group names
            const groupNames = data.programGroups.map((g) => g.name);
            if (new Set(groupNames).size !== groupNames.length) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.invalidGroupConfiguration, 400);
            }
            // Validate each group has maximum 3 days
            for (const group of data.programGroups) {
                if (group.days.length > 3) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.validation.tooManyDays, 400);
                }
            }
        }
        // Validate all subject assignments if provided
        if (data.subjectAssignments && data.subjectAssignments.length > 0) {
            await this.validateSubjectAssignments(data.subjectAssignments, programGroupsToValidate);
            // Validate all hall classes exist and belong to the selected hall
            const hallId = data.hallId || program.hallId;
            await this.validateHallClasses(data.subjectAssignments, hallId);
        }
        // Validate break configuration if any break field is provided
        if (data.enableBreak !== undefined ||
            data.breakAfterClass !== undefined ||
            data.breakMinutes !== undefined) {
            // If enabling breaks, both breakAfterClass and breakMinutes should be provided
            if (data.enableBreak === true) {
                if (data.breakAfterClass === undefined &&
                    data.breakMinutes === undefined) {
                    const program = await this.programRepository.findById(id);
                    // Add null check before accessing program properties
                    if (program &&
                        (program.breakAfterClass === null || program.breakMinutes === null)) {
                        throw new ApplicationError_1.ApplicationError("Break configuration requires both breakAfterClass and breakMinutes when enabling breaks", 400);
                    }
                }
                // Validate breakAfterClass is within range if provided
                if (data.breakAfterClass !== undefined &&
                    (data.breakAfterClass < 1 || data.breakAfterClass > 10)) {
                    throw new ApplicationError_1.ApplicationError("breakAfterClass must be between 1 and 10", 400);
                }
                // Validate breakMinutes is within range if provided
                if (data.breakMinutes !== undefined &&
                    (data.breakMinutes < 5 || data.breakMinutes > 60)) {
                    throw new ApplicationError_1.ApplicationError("breakMinutes must be between 5 and 60", 400);
                }
            }
            // If disabling breaks, set related fields to undefined
            // TypeScript doesn't allow assigning null to number | undefined
            if (data.enableBreak === false) {
                // Use undefined instead of null to satisfy TypeScript
                data.breakAfterClass = undefined;
                data.breakMinutes = undefined;
            }
        }
        // Update the program
        await this.programRepository.updateWithDetails(id, data);
    }
    async deleteProgram(id) {
        // Verify program exists
        const program = await this.programRepository.findById(id);
        if (!program) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.notFound, 404);
        }
        // Delete the program (cascade delete will handle translations, groups and subject assignments)
        await this.programRepository.delete(id);
    }
    async getProgramById(id) {
        const program = await this.programRepository.findById(id);
        if (!program) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.notFound, 404);
        }
        return entertainment_program_mapper_1.EntertainmentProgramMapper.toDetailDto(program);
    }
    async getAllPrograms(params) {
        const [programs, total] = await this.programRepository.findAllWithFilters({
            page: params.page || 1,
            limit: params.limit || 10,
            search: params.search,
            ageGroup: params.ageGroup,
            branchId: params.branchId,
            isActive: params.isActive,
            languageId: params.languageId,
            startDate: params.startDate,
            endDate: params.endDate,
        });
        // Map the programs to DTOs
        const data = entertainment_program_mapper_1.EntertainmentProgramMapper.toListDtoArray(programs);
        // Calculate pagination info
        const page = Number(params.page) || 1;
        const limit = Number(params.limit) || 10;
        const totalPages = Math.ceil(total / limit);
        return {
            data,
            pagination: {
                page,
                limit,
                totalItems: total,
                totalPages,
            },
        };
    }
    // Helper methods
    async validateSubjectAssignments(assignments, programGroups) {
        // First, collect all days from all groups to know which days are valid
        const validDays = new Set();
        programGroups.forEach((group) => {
            group.days.forEach((day) => validDays.add(day));
        });
        // Check for duplicate subject/day combinations and validate days
        const subjectDayMap = new Map();
        for (const assignment of assignments) {
            // Verify that the day is included in at least one program group
            if (!validDays.has(assignment.day)) {
                throw new ApplicationError_1.ApplicationError(`Day ${assignment.day} is not included in any program group`, 400);
            }
            // Verify the entertainment subject exists
            const subject = await this.entertainmentSubjectRepository.findById(assignment.entertainmentSubjectId);
            if (!subject) {
                throw new ApplicationError_1.ApplicationError(`${messages_1.messages.entertainmentPrograms.errors.entertainmentSubjectNotFound.en} (ID: ${assignment.entertainmentSubjectId})`, 404);
            }
            // Track subject/day combinations to prevent duplicates
            if (!subjectDayMap.has(assignment.entertainmentSubjectId)) {
                subjectDayMap.set(assignment.entertainmentSubjectId, new Set());
            }
            const daysSet = subjectDayMap.get(assignment.entertainmentSubjectId);
            // Check if this subject is already assigned to this day
            if (daysSet.has(assignment.day)) {
                throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.duplicateSubjectAssignment, 400);
            }
            // Add this day to the set for this subject
            daysSet.add(assignment.day);
        }
    }
    async validateHallClasses(assignments, hallId) {
        // Get all hall classes for this hall
        const hallClasses = await this.hallClassRepository.findMany({ hallId });
        // Create a set of valid hall class IDs for quick lookup
        const validHallClassIds = new Set(hallClasses.map((c) => c.id));
        // Validate each class reference
        for (const assignment of assignments) {
            if (!validHallClassIds.has(assignment.hallClassId)) {
                // Check if the hall class exists at all
                const hallClass = await this.hallClassRepository.findById(assignment.hallClassId);
                if (!hallClass) {
                    throw new ApplicationError_1.ApplicationError(messages_1.messages.entertainmentPrograms.errors.hallClassNotFound, 404);
                }
                else {
                    // Hall class exists but doesn't belong to the specified hall
                    throw new ApplicationError_1.ApplicationError(`Hall class does not belong to the selected hall`, 400);
                }
            }
        }
    }
};
exports.EntertainmentProgramService = EntertainmentProgramService;
exports.EntertainmentProgramService = EntertainmentProgramService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("EntertainmentProgramRepository")),
    __param(1, (0, tsyringe_1.inject)("BranchRepository")),
    __param(2, (0, tsyringe_1.inject)("HallRepository")),
    __param(3, (0, tsyringe_1.inject)("HallClassRepository")),
    __param(4, (0, tsyringe_1.inject)("EntertainmentSubjectRepository")),
    __metadata("design:paramtypes", [entertainment_program_repository_1.EntertainmentProgramRepository,
        branch_repository_1.BranchRepository,
        hall_repository_1.HallRepository,
        hall_class_repository_1.HallClassRepository,
        entertainment_subject_repository_1.EntertainmentSubjectRepository])
], EntertainmentProgramService);
//# sourceMappingURL=entertainment-program.service.js.map