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
exports.RequestRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let RequestRepository = class RequestRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("request");
    }
    async getRequests(page, limit, type) {
        try {
            const skip = (page - 1) * limit;
            const whereClause = type ? { type } : {};
            const [total, items] = await Promise.all([
                this.prisma.request.count({
                    where: whereClause,
                }),
                this.prisma.request.findMany({
                    where: whereClause,
                    skip,
                    take: limit,
                    orderBy: { createdAt: "desc" },
                }),
            ]);
            return {
                items,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasNextPage: skip + limit < total,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("getRequests", error);
        }
    }
};
exports.RequestRepository = RequestRepository;
exports.RequestRepository = RequestRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], RequestRepository);
//# sourceMappingURL=request.repository.js.map