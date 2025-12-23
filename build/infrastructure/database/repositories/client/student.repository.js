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
exports.StudentRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("@/infrastructure/database/repositories/BaseRepository");
let StudentRepository = class StudentRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("student");
    }
    async createStudent(userId, data) {
        try {
            const student = await this.prisma.student.create({
                data: {
                    userId,
                    studentName: data.studentName,
                    parentName: data.parentName,
                    phoneNumber: data.phoneNumber,
                    civilId: data.civilId,
                    relationship: data.relationship, // Cast to any to resolve type mismatch
                    grade: data.grade,
                    birthdate: new Date(data.birthdate),
                    gender: data.gender, // Cast to any to resolve type mismatch
                    nationality: data.nationality,
                    school: data.school,
                    address: data.address,
                    zoneId: data.zoneId,
                    profileImage: data.profileImage,
                },
            });
            return student;
        }
        catch (error) {
            this.handleError("createStudent", error);
        }
    }
    async findByUserId(userId, page = 1, limit = 10) {
        try {
            const skip = (page - 1) * limit;
            const [students, totalItems] = await Promise.all([
                this.prisma.student.findMany({
                    where: {
                        userId,
                    },
                    include: {
                        zone: {
                            select: {
                                name: true,
                            },
                        },
                    },
                    skip,
                    take: limit,
                    orderBy: {
                        createdAt: "desc",
                    },
                }),
                this.prisma.student.count({
                    where: {
                        userId,
                    },
                }),
            ]);
            return {
                students: students,
                totalItems,
            };
        }
        catch (error) {
            this.handleError("findByUserId", error);
        }
    }
    async findByIdAndUserId(studentId, userId) {
        try {
            const student = await this.prisma.student.findFirst({
                where: {
                    id: studentId,
                    userId,
                },
                include: {
                    zone: {
                        select: {
                            name: true,
                        },
                    },
                },
            });
            return student;
        }
        catch (error) {
            this.handleError("findByIdAndUserId", error);
        }
    }
    async checkCivilIdExists(civilId) {
        try {
            const count = await this.prisma.student.count({
                where: {
                    civilId,
                },
            });
            return count > 0;
        }
        catch (error) {
            this.handleError("checkCivilIdExists", error);
        }
    }
};
exports.StudentRepository = StudentRepository;
exports.StudentRepository = StudentRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], StudentRepository);
//# sourceMappingURL=student.repository.js.map