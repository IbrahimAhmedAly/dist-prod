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
exports.JobTitleRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const job_title_mapper_1 = require("@/domain/mappers/job-title.mapper");
let JobTitleRepository = class JobTitleRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("jobTitle");
    }
    async createJobTitle(data) {
        try {
            return await this.model.create({
                data,
            });
        }
        catch (error) {
            this.handleError("createJobTitle", error);
        }
    }
    async updateJobTitle(id, data) {
        try {
            return await this.model.update({
                where: { id },
                data,
            });
        }
        catch (error) {
            this.handleError("updateJobTitle", error);
        }
    }
    async getAllJobTitles() {
        try {
            const jobTitles = await this.model.findMany({
                orderBy: {
                    createdAt: "desc",
                },
            });
            return job_title_mapper_1.JobTitleMapper.toDtoList(jobTitles);
        }
        catch (error) {
            this.handleError("getAllJobTitles", error);
        }
    }
};
exports.JobTitleRepository = JobTitleRepository;
exports.JobTitleRepository = JobTitleRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], JobTitleRepository);
//# sourceMappingURL=job-title.repository.js.map