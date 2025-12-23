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
exports.RequestService = void 0;
const tsyringe_1 = require("tsyringe");
const request_repository_1 = require("@/infrastructure/database/repositories/cms/request.repository");
let RequestService = class RequestService {
    constructor(requestRepository) {
        this.requestRepository = requestRepository;
    }
    async createRequest(data) {
        const requestData = Object.assign(Object.assign({}, data), { status: "OPEN", type: data.type });
        return this.requestRepository.create(requestData);
    }
    async getRequests(page, limit, type) {
        return this.requestRepository.getRequests(page, limit, type);
    }
    async deleteRequest(id) {
        await this.requestRepository.delete(id);
    }
    async updateRequestStatus(id, status) {
        return this.requestRepository.update(id, { status });
    }
};
exports.RequestService = RequestService;
exports.RequestService = RequestService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("RequestRepository")),
    __metadata("design:paramtypes", [request_repository_1.RequestRepository])
], RequestService);
//# sourceMappingURL=request.service.js.map