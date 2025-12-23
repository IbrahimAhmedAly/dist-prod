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
exports.ProgramService = void 0;
const tsyringe_1 = require("tsyringe");
const program_repository_1 = require("@/infrastructure/database/repositories/program/program.repository");
const branch_repository_1 = require("@/infrastructure/database/repositories/admin/branch.repository");
const hall_repository_1 = require("@/infrastructure/database/repositories/admin/hall.repository");
const program_mapper_1 = require("@/domain/mappers/program/program.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ProgramService = class ProgramService {
    constructor(programRepository, branchRepository, hallRepository) {
        this.programRepository = programRepository;
        this.branchRepository = branchRepository;
        this.hallRepository = hallRepository;
    }
    async createProgram(data) {
        await this.programRepository.createWithSubjects(data);
    }
    async updateProgram(id, data) {
        const program = await this.programRepository.findById(id);
        if (!program) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.programs.errors.notFound);
        }
        await this.programRepository.updateWithSubjects(id, data);
    }
    async deleteProgram(id) {
        const program = await this.programRepository.findById(id);
        if (!program) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.programs.errors.notFound);
        }
        await this.programRepository.update(id, { isActive: false });
    }
    async getProgramById(id) {
        const program = await this.programRepository.findByIdWithRelations(id);
        if (!program) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.programs.errors.notFound);
        }
        return program_mapper_1.ProgramMapper.toDetailDto(program);
    }
    async getAllPrograms(params) {
        const [programs, total] = await this.programRepository.findAllWithFilters(params);
        const page = params.page || 1;
        const limit = params.limit || 10;
        return {
            data: program_mapper_1.ProgramMapper.toListDtoArray(programs),
            pagination: {
                page,
                limit,
                totalItems: total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async getProgramSubjects(params) {
        try {
            const { lang = "en" } = params, queryParams = __rest(params, ["lang"]);
            const [programSubjects, total] = await this.programRepository.findProgramSubjectsWithFilters(Object.assign(Object.assign({}, queryParams), { lang }));
            const data = program_mapper_1.ProgramMapper.toProgramSubjectListDtoArray(programSubjects, lang);
            const pagination = this.calculatePagination(total, params.page || 1, params.limit || 10);
            return { data, pagination };
        }
        catch (error) {
            throw new ApplicationError_1.ApplicationError(messages_1.messages.programs.errors.retrieveSubjectsFailed, 500);
        }
    }
    calculatePagination(total, page, limit) {
        return {
            page,
            limit,
            totalItems: total,
            totalPages: Math.ceil(total / limit),
        };
    }
};
exports.ProgramService = ProgramService;
exports.ProgramService = ProgramService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ProgramRepository")),
    __param(1, (0, tsyringe_1.inject)("BranchRepository")),
    __param(2, (0, tsyringe_1.inject)("HallRepository")),
    __metadata("design:paramtypes", [program_repository_1.ProgramRepository,
        branch_repository_1.BranchRepository,
        hall_repository_1.HallRepository])
], ProgramService);
//# sourceMappingURL=program.service.js.map