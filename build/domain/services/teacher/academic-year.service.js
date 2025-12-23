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
exports.AcademicYearService = void 0;
const tsyringe_1 = require("tsyringe");
const academic_year_repository_1 = require("@/infrastructure/database/repositories/teacher/academic-year.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const academic_year_mapper_1 = require("@/domain/mappers/teacher/academic-year.mapper");
let AcademicYearService = class AcademicYearService {
    constructor(academicYearRepository) {
        this.academicYearRepository = academicYearRepository;
    }
    async createAcademicYear(data) {
        try {
            // Check if academic year with the same year and education type already exists
            const exists = await this.academicYearRepository.findOne({
                year: data.year,
                educationType: data.educationType,
            });
            if (exists) {
                throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.academicYearMessages.errors.alreadyExists);
            }
            // Create academic year with semesters
            await this.academicYearRepository.createAcademicYear(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.createFailed);
        }
    }
    async updateAcademicYear(id, data) {
        try {
            const exists = await this.academicYearRepository.findById(id);
            if (!exists) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.academicYearMessages.errors.notFound);
            }
            // Check if academic year is already started
            if (exists.isStarted) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.academicYearMessages.errors.alreadyStarted);
            }
            // If trying to update year and education type, check if it would create a duplicate
            if (data.year && data.educationType) {
                const duplicate = await this.academicYearRepository.findOne({
                    year: data.year,
                    educationType: data.educationType,
                    id: { not: id },
                });
                if (duplicate) {
                    throw ApplicationError_1.ApplicationError.Conflict(messages_1.messages.academicYearMessages.errors.alreadyExists);
                }
            }
            // Update academic year with semesters
            await this.academicYearRepository.updateAcademicYear(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.updateFailed);
        }
    }
    async deleteAcademicYear(id) {
        try {
            const academicYear = await this.academicYearRepository.findById(id);
            if (!academicYear) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.academicYearMessages.errors.notFound);
            }
            // Check if academic year is already started or finished
            if (academicYear.isStarted || academicYear.isFinished) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.academicYearMessages.errors.cannotDeleteActive);
            }
            await this.academicYearRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.deleteFailed);
        }
    }
    async getAllAcademicYears(params) {
        try {
            // Default include to load semesters
            const defaultInclude = {
                semesters: {
                    orderBy: {
                        semesterNumber: "asc",
                    },
                },
            };
            // Merge with any existing include params
            const mergedParams = Object.assign(Object.assign({}, params), { include: Object.assign(Object.assign({}, defaultInclude), ((params === null || params === void 0 ? void 0 : params.include) || {})) });
            const result = await this.academicYearRepository.findAll(mergedParams);
            return Object.assign(Object.assign({}, result), { items: academic_year_mapper_1.AcademicYearMapper.toDtoArray(result.items) });
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.retrieveFailed);
        }
    }
    async getAcademicYearById(id) {
        try {
            const academicYear = await this.academicYearRepository.findById(id);
            if (!academicYear) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.academicYearMessages.errors.notFound);
            }
            return academic_year_mapper_1.AcademicYearMapper.toDto(academicYear);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.retrieveFailed);
        }
    }
    async startAcademicYear(id) {
        try {
            const academicYear = await this.academicYearRepository.findById(id);
            if (!academicYear) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.academicYearMessages.errors.notFound);
            }
            if (academicYear.isStarted) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.academicYearMessages.errors.alreadyStarted);
            }
            if (academicYear.isFinished) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.academicYearMessages.errors.alreadyFinished);
            }
            await this.academicYearRepository.startAcademicYear(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.startFailed);
        }
    }
    async finishAcademicYear(id) {
        try {
            const academicYear = await this.academicYearRepository.findById(id);
            if (!academicYear) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.academicYearMessages.errors.notFound);
            }
            if (!academicYear.isStarted) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.academicYearMessages.errors.notStartedYet);
            }
            if (academicYear.isFinished) {
                throw ApplicationError_1.ApplicationError.BadRequest(messages_1.messages.academicYearMessages.errors.alreadyFinished);
            }
            await this.academicYearRepository.finishAcademicYear(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.academicYearMessages.errors.finishFailed);
        }
    }
    /**
     * Standardized error handling for service methods
     */
    handleServiceError(error, defaultMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        throw ApplicationError_1.ApplicationError.Internal(defaultMessage);
    }
};
exports.AcademicYearService = AcademicYearService;
exports.AcademicYearService = AcademicYearService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("AcademicYearRepository")),
    __metadata("design:paramtypes", [academic_year_repository_1.AcademicYearRepository])
], AcademicYearService);
//# sourceMappingURL=academic-year.service.js.map