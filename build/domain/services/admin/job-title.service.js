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
exports.JobTitleService = void 0;
const tsyringe_1 = require("tsyringe");
const job_title_repository_1 = require("@/infrastructure/database/repositories/admin/job-title.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let JobTitleService = class JobTitleService {
    constructor(jobTitleRepository) {
        this.jobTitleRepository = jobTitleRepository;
    }
    async createJobTitle(data) {
        return this.jobTitleRepository.createJobTitle(data);
    }
    async updateJobTitle(id, data) {
        const exists = await this.jobTitleRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobTitles.errors.notFound);
        }
        return this.jobTitleRepository.updateJobTitle(id, data);
    }
    async deleteJobTitle(id) {
        const exists = await this.jobTitleRepository.findById(id);
        if (!exists) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.jobTitles.errors.notFound);
        }
        await this.jobTitleRepository.delete(id);
    }
    async getAllJobTitles() {
        return this.jobTitleRepository.getAllJobTitles();
    }
};
exports.JobTitleService = JobTitleService;
exports.JobTitleService = JobTitleService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("JobTitleRepository")),
    __metadata("design:paramtypes", [job_title_repository_1.JobTitleRepository])
], JobTitleService);
//# sourceMappingURL=job-title.service.js.map