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
exports.JobApplicationRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let JobApplicationRepository = class JobApplicationRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("jobApplication");
    }
    async getJobApplicationsWithPosition(page, limit) {
        try {
            const skip = (page - 1) * limit;
            const [total, items] = await Promise.all([
                this.prisma.jobApplication.count(),
                this.prisma.jobApplication.findMany({
                    skip,
                    take: limit,
                    include: {
                        position: true,
                    },
                    orderBy: { createdAt: "desc" },
                }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("getJobApplicationsWithPosition", error);
        }
    }
    async getJobApplicationWithPosition(id) {
        try {
            return await this.prisma.jobApplication.findUnique({
                where: { id },
                include: {
                    position: true,
                },
            });
        }
        catch (error) {
            this.handleError("getJobApplicationWithPosition", error);
        }
    }
};
exports.JobApplicationRepository = JobApplicationRepository;
exports.JobApplicationRepository = JobApplicationRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], JobApplicationRepository);
//# sourceMappingURL=job-application.repository.js.map