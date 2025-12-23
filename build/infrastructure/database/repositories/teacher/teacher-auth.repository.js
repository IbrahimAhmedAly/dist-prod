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
exports.TeacherAuthRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let TeacherAuthRepository = class TeacherAuthRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("teacherOtp");
    }
    async findTeacherByEmail(email) {
        try {
            return await this.prisma.teacher.findUnique({
                where: { email },
            });
        }
        catch (error) {
            this.handleError("findTeacherByEmail", error);
        }
    }
    async findTeacherById(id) {
        try {
            return await this.prisma.teacher.findUnique({
                where: { id },
            });
        }
        catch (error) {
            this.handleError("findTeacherById", error);
        }
    }
    async findValidOtpByTeacherId(teacherId) {
        try {
            const now = new Date();
            return await this.prisma.teacherOtp.findFirst({
                where: {
                    teacherId,
                    isUsed: false,
                    expiresAt: {
                        gt: now,
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
        }
        catch (error) {
            this.handleError("findValidOtpByTeacherId", error);
        }
    }
    async findValidOtp(hashedOtp) {
        try {
            const now = new Date();
            return await this.prisma.teacherOtp.findFirst({
                where: {
                    otp: hashedOtp,
                    isUsed: false,
                    expiresAt: {
                        gt: now,
                    },
                },
            });
        }
        catch (error) {
            this.handleError("findValidOtp", error);
        }
    }
    async createOtp(data) {
        try {
            await this.prisma.teacherOtp.create({
                data,
            });
        }
        catch (error) {
            this.handleError("createOtp", error);
        }
    }
    async markOtpAsUsed(id) {
        try {
            await this.prisma.teacherOtp.update({
                where: { id },
                data: { isUsed: true },
            });
        }
        catch (error) {
            this.handleError("markOtpAsUsed", error);
        }
    }
};
exports.TeacherAuthRepository = TeacherAuthRepository;
exports.TeacherAuthRepository = TeacherAuthRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], TeacherAuthRepository);
//# sourceMappingURL=teacher-auth.repository.js.map