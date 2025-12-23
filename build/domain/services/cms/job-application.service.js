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
exports.JobApplicationService = void 0;
const tsyringe_1 = require("tsyringe");
const job_application_repository_1 = require("@/infrastructure/database/repositories/cms/job-application.repository");
const position_repository_1 = require("@/infrastructure/database/repositories/cms/position.repository");
const job_application_mapper_1 = require("@/domain/mappers/cms/job-application.mapper");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let JobApplicationService = class JobApplicationService {
    constructor(jobApplicationRepository, positionRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.positionRepository = positionRepository;
    }
    async createJobApplication(data) {
        const position = await this.positionRepository.findById(data.positionId);
        if (!position) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobApplication.errors.positionNotFound);
        }
        const jobApplication = await this.jobApplicationRepository.create(data);
        return job_application_mapper_1.JobApplicationMapper.toDto(jobApplication, position);
    }
    async updateJobApplication(id, data) {
        const jobApplication = await this.jobApplicationRepository.findById(id);
        if (!jobApplication) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobApplication.errors.notFound);
        }
        let position = null;
        if (data.positionId) {
            position = await this.positionRepository.findById(data.positionId);
            if (!position) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobApplication.errors.positionNotFound);
            }
        }
        else {
            position = await this.positionRepository.findById(jobApplication.positionId);
            if (!position) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobApplication.errors.positionNotFound);
            }
        }
        const updatedJobApplication = await this.jobApplicationRepository.update(id, data);
        return job_application_mapper_1.JobApplicationMapper.toDto(updatedJobApplication, position);
    }
    async deleteJobApplication(id) {
        const exists = await this.jobApplicationRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobApplication.errors.notFound);
        }
        await this.jobApplicationRepository.delete(id);
    }
    async getJobApplications(page, limit) {
        const [applications, total] = await this.jobApplicationRepository.getJobApplicationsWithPosition(page, limit);
        // Create positions map
        const positionsMap = applications.reduce((acc, app) => {
            if (app.position) {
                acc[app.positionId] = app.position;
            }
            return acc;
        }, {});
        return {
            items: job_application_mapper_1.JobApplicationMapper.toDtoList(applications, positionsMap),
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNextPage: page * limit < total,
            hasPreviousPage: page > 1,
        };
    }
    async getJobApplicationById(id) {
        const jobApplication = await this.jobApplicationRepository.getJobApplicationWithPosition(id);
        if (!jobApplication || !jobApplication.position) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobApplication.errors.notFound);
        }
        return job_application_mapper_1.JobApplicationMapper.toDto(jobApplication, jobApplication.position);
    }
};
exports.JobApplicationService = JobApplicationService;
exports.JobApplicationService = JobApplicationService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("JobApplicationRepository")),
    __param(1, (0, tsyringe_1.inject)("PositionRepository")),
    __metadata("design:paramtypes", [job_application_repository_1.JobApplicationRepository,
        position_repository_1.PositionRepository])
], JobApplicationService);
//# sourceMappingURL=job-application.service.js.map