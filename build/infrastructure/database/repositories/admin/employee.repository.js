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
exports.EmployeeRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
const generate_employee_id_helper_1 = require("@/utils/helpers/generate-employee-id.helper");
const client_1 = require("@prisma/client");
const file_type_enum_1 = require("@/domain/enums/file-type.enum");
const includeRelations = {
    department: {
        select: {
            id: true,
            name: true,
        },
    },
    branch: {
        select: {
            id: true,
            name: true,
        },
    },
    academicInfo: {
        include: {
            files: true,
        },
    },
    jobInfo: {
        include: {
            jobTitle: {
                select: {
                    id: true,
                    name: true,
                },
            },
            role: {
                select: {
                    id: true,
                    name: true,
                },
            },
            workShift: {
                select: {
                    id: true,
                    name: true,
                },
            },
            contractType: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    },
    // Add custodies relation
    custodies: {
        where: {
            isActive: true, // Only include active custodies
        },
        include: {
            custodyType: {
                select: {
                    id: true,
                    name: true,
                },
            },
            items: {
                select: {
                    id: true,
                    item: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc", // Most recent first
        },
    },
};
let EmployeeRepository = class EmployeeRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("employee");
    }
    async createEmployee(data) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        try {
            const employeeId = (0, generate_employee_id_helper_1.generateEmployeeId)();
            const isWages = ((_a = data.personalInfo) === null || _a === void 0 ? void 0 : _a.isWages) === true;
            // Prepare the basic employee data - exclude departmentId and branchId from spread
            const _l = data.personalInfo || {}, { departmentId, branchId } = _l, personalInfoWithoutRelations = __rest(_l, ["departmentId", "branchId"]);
            const employeeData = Object.assign(Object.assign({}, personalInfoWithoutRelations), { employeeId });
            // Handle department connection if provided
            if ((_b = data.personalInfo) === null || _b === void 0 ? void 0 : _b.departmentId) {
                employeeData.department = {
                    connect: { id: data.personalInfo.departmentId },
                };
            }
            // Handle branch connection if provided
            if ((_c = data.personalInfo) === null || _c === void 0 ? void 0 : _c.branchId) {
                employeeData.branch = {
                    connect: { id: data.personalInfo.branchId },
                };
            }
            // Handle academic info - only create if data is provided
            if (data.academicInfo &&
                (data.academicInfo.academicDegree ||
                    data.academicInfo.specialization ||
                    data.academicInfo.university ||
                    data.academicInfo.yearsOfExperience !== undefined)) {
                employeeData.academicInfo = {
                    create: {
                        academicDegree: data.academicInfo.academicDegree,
                        specialization: data.academicInfo.specialization,
                        university: data.academicInfo.university,
                        yearsOfExperience: data.academicInfo.yearsOfExperience,
                    },
                };
            }
            // Handle job info - only create if required data is provided
            if (data.jobInfo &&
                (data.jobInfo.salary ||
                    data.jobInfo.annualVacation ||
                    data.jobInfo.paymentMethod ||
                    data.jobInfo.jobTitleId ||
                    data.jobInfo.roleId ||
                    data.jobInfo.workShiftId ||
                    data.jobInfo.contractTypeId)) {
                const jobInfoData = {
                    salary: data.jobInfo.salary,
                    annualVacation: data.jobInfo.annualVacation,
                    paymentMethod: data.jobInfo.paymentMethod,
                    branchId: data.jobInfo.branchId,
                    fingerprintId: data.jobInfo.fingerprintId,
                    clockIn: data.jobInfo.clockIn,
                    clockOut: data.jobInfo.clockOut,
                };
                // Add connections only if IDs are provided
                if (data.jobInfo.jobTitleId) {
                    jobInfoData.jobTitle = { connect: { id: data.jobInfo.jobTitleId } };
                }
                if (data.jobInfo.roleId) {
                    jobInfoData.role = { connect: { id: data.jobInfo.roleId } };
                }
                if (data.jobInfo.workShiftId) {
                    jobInfoData.workShift = { connect: { id: data.jobInfo.workShiftId } };
                }
                if (data.jobInfo.contractTypeId) {
                    jobInfoData.contractType = {
                        connect: { id: data.jobInfo.contractTypeId },
                    };
                }
                employeeData.jobInfo = {
                    create: jobInfoData,
                };
            }
            const employee = await this.model.create({
                data: employeeData,
                include: {
                    academicInfo: true,
                },
            });
            // Handle files creation if academic info exists and files are provided
            if (employee.academicInfo &&
                ((_d = data.academicInfo) === null || _d === void 0 ? void 0 : _d.files) &&
                data.academicInfo.files.length > 0) {
                await this.model.update({
                    where: { id: employee.id },
                    data: {
                        files: {
                            createMany: {
                                data: data.academicInfo.files.map((file) => (Object.assign(Object.assign({}, file), { academicQualificationId: employee.academicInfo.id }))),
                            },
                        },
                    },
                });
            }
            await this.prisma.salary.create({
                data: {
                    employeeId: employee.id,
                    employeeName: (_e = data.personalInfo) === null || _e === void 0 ? void 0 : _e.name,
                    salary: ((_f = data.jobInfo) === null || _f === void 0 ? void 0 : _f.salary)
                        ? new client_1.Prisma.Decimal(data.jobInfo.salary)
                        : null,
                    contractType: ((_h = (_g = employee.jobInfo) === null || _g === void 0 ? void 0 : _g.contractType) === null || _h === void 0 ? void 0 : _h.name) || null,
                    paymentMethod: ((_j = data.jobInfo) === null || _j === void 0 ? void 0 : _j.paymentMethod) || client_1.PaymentMethod.BANK_TRANSFER, // Default value if not provided
                    iban: ((_k = data.personalInfo) === null || _k === void 0 ? void 0 : _k.iban) || null,
                },
            });
            return await this.model.findUnique({
                where: { id: employee.id },
                include: includeRelations,
            });
        }
        catch (error) {
            this.handleError("createEmployee", error);
        }
    }
    async updateEmployee(id, data) {
        try {
            const updateData = {};
            // Handle personal info updates
            if (data.personalInfo) {
                // Only update fields that are provided
                if (data.personalInfo.name !== undefined)
                    updateData.name = data.personalInfo.name;
                if (data.personalInfo.email !== undefined)
                    updateData.email = data.personalInfo.email;
                if (data.personalInfo.phoneNumber !== undefined)
                    updateData.phoneNumber = data.personalInfo.phoneNumber;
                if (data.personalInfo.nationality !== undefined)
                    updateData.nationality = data.personalInfo.nationality;
                if (data.personalInfo.passportNumber !== undefined)
                    updateData.passportNumber = data.personalInfo.passportNumber;
                if (data.personalInfo.passportExpiry !== undefined)
                    updateData.passportExpiry = data.personalInfo.passportExpiry;
                if (data.personalInfo.civilId !== undefined)
                    updateData.civilId = data.personalInfo.civilId;
                if (data.personalInfo.civilIdExpiry !== undefined)
                    updateData.civilIdExpiry = data.personalInfo.civilIdExpiry;
                if (data.personalInfo.address !== undefined)
                    updateData.address = data.personalInfo.address;
                if (data.personalInfo.joiningDate !== undefined)
                    updateData.joiningDate = data.personalInfo.joiningDate;
                if (data.personalInfo.iban !== undefined)
                    updateData.iban = data.personalInfo.iban;
                if (data.personalInfo.photoKey !== undefined)
                    updateData.photoKey = data.personalInfo.photoKey;
                if (data.personalInfo.type !== undefined)
                    updateData.type = data.personalInfo.type;
                if (data.personalInfo.isActive !== undefined)
                    updateData.isActive = data.personalInfo.isActive;
                if (data.personalInfo.isWages !== undefined)
                    updateData.isWages = data.personalInfo.isWages;
                if (data.personalInfo.departmentId !== undefined) {
                    updateData.department = data.personalInfo.departmentId
                        ? { connect: { id: data.personalInfo.departmentId } }
                        : { disconnect: true };
                }
                if (data.personalInfo.branchId !== undefined) {
                    updateData.branch = data.personalInfo.branchId
                        ? { connect: { id: data.personalInfo.branchId } }
                        : { disconnect: true };
                }
            }
            // Handle academic info updates
            if (data.academicInfo) {
                const academicData = {};
                if (data.academicInfo.academicDegree !== undefined)
                    academicData.academicDegree = data.academicInfo.academicDegree;
                if (data.academicInfo.specialization !== undefined)
                    academicData.specialization = data.academicInfo.specialization;
                if (data.academicInfo.university !== undefined)
                    academicData.university = data.academicInfo.university;
                if (data.academicInfo.yearsOfExperience !== undefined)
                    academicData.yearsOfExperience = data.academicInfo.yearsOfExperience;
                // Handle files if provided
                if (data.academicInfo.files !== undefined) {
                    academicData.files = {
                        deleteMany: {},
                        create: data.academicInfo.files.map((file) => (Object.assign(Object.assign({}, file), { employeeId: id, expiryDate: file.fileType === file_type_enum_1.FileType.ADDITIONAL_LICENSE
                                ? file.expiryDate
                                : null }))),
                    };
                }
                updateData.academicInfo = {
                    upsert: {
                        create: academicData,
                        update: academicData,
                    },
                };
            }
            // Handle job info updates
            if (data.jobInfo) {
                const jobData = {};
                if (data.jobInfo.salary !== undefined)
                    jobData.salary = data.jobInfo.salary;
                if (data.jobInfo.annualVacation !== undefined)
                    jobData.annualVacation = data.jobInfo.annualVacation;
                if (data.jobInfo.paymentMethod !== undefined)
                    jobData.paymentMethod = data.jobInfo.paymentMethod;
                if (data.jobInfo.branchId !== undefined)
                    jobData.branchId = data.jobInfo.branchId;
                if (data.jobInfo.fingerprintId !== undefined)
                    jobData.fingerprintId = data.jobInfo.fingerprintId;
                if (data.jobInfo.clockIn !== undefined)
                    jobData.clockIn = data.jobInfo.clockIn;
                if (data.jobInfo.clockOut !== undefined)
                    jobData.clockOut = data.jobInfo.clockOut;
                // Handle connections
                if (data.jobInfo.jobTitleId !== undefined) {
                    jobData.jobTitle = data.jobInfo.jobTitleId
                        ? { connect: { id: data.jobInfo.jobTitleId } }
                        : { disconnect: true };
                }
                if (data.jobInfo.roleId !== undefined) {
                    jobData.role = data.jobInfo.roleId
                        ? { connect: { id: data.jobInfo.roleId } }
                        : { disconnect: true };
                }
                if (data.jobInfo.workShiftId !== undefined) {
                    jobData.workShift = data.jobInfo.workShiftId
                        ? { connect: { id: data.jobInfo.workShiftId } }
                        : { disconnect: true };
                }
                if (data.jobInfo.contractTypeId !== undefined) {
                    jobData.contractType = data.jobInfo.contractTypeId
                        ? { connect: { id: data.jobInfo.contractTypeId } }
                        : { disconnect: true };
                }
                updateData.jobInfo = {
                    upsert: {
                        create: jobData,
                        update: jobData,
                    },
                };
            }
            return await this.model.update({
                where: { id },
                data: updateData,
                include: includeRelations,
            });
        }
        catch (error) {
            this.handleError("updateEmployee", error);
        }
    }
    async findFirst(params) {
        try {
            return await this.model.findFirst({
                where: Object.assign(Object.assign({}, params.where), { isDeleted: false }),
                include: includeRelations,
            });
        }
        catch (error) {
            this.handleError("findFirst", error);
        }
    }
    async getAllEmployees(params) {
        try {
            const page = typeof params.page === "string"
                ? parseInt(params.page, 10)
                : params.page || 1;
            const limit = typeof params.limit === "string"
                ? parseInt(params.limit, 10)
                : params.limit || 10;
            const isDeleted = params.isDeleted === undefined
                ? false // default to false if not provided
                : params.isDeleted === "true" || params.isDeleted === true;
            // Process isWages similar to isDeleted
            const isWages = params.isWages === undefined
                ? undefined // Don't filter by default
                : params.isWages === "true" || params.isWages === true;
            const { search, isActive, branchId } = params;
            const skip = (page - 1) * limit;
            const where = Object.assign(Object.assign(Object.assign(Object.assign({ isDeleted }, (isActive !== undefined && { isActive })), (isWages !== undefined && { isWages })), (branchId && { branchId })), (search && {
                OR: [
                    { name: { contains: search, mode: "insensitive" } },
                    { email: { contains: search, mode: "insensitive" } },
                    { employeeId: { contains: search, mode: "insensitive" } },
                ],
            }));
            const [data, total] = await Promise.all([
                this.model.findMany({
                    where,
                    skip,
                    take: limit,
                    orderBy: { createdAt: "desc" },
                    include: includeRelations,
                }),
                this.model.count({ where }),
            ]);
            return [data, total];
        }
        catch (error) {
            this.handleError("getAllEmployees", error);
        }
    }
    async findById(id) {
        try {
            return await this.model.findUnique({
                where: { id, isDeleted: false },
                include: includeRelations,
            });
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
    async findByEmail(email) {
        try {
            return await this.model.findUnique({
                where: { email },
                include: includeRelations,
            });
        }
        catch (error) {
            this.handleError("findByEmail", error);
        }
    }
    async findByCivilId(civilId) {
        try {
            return await this.model.findUnique({
                where: { civilId },
                include: includeRelations,
            });
        }
        catch (error) {
            this.handleError("findByCivilId", error);
        }
    }
    async getFilteredEmployees(params) {
        try {
            const page = typeof params.page === "string"
                ? parseInt(params.page, 10)
                : params.page || 1;
            const limit = typeof params.limit === "string"
                ? parseInt(params.limit, 10)
                : params.limit || 10;
            const { search, type } = params;
            const skip = (page - 1) * limit;
            const where = Object.assign(Object.assign({ isActive: true, isDeleted: false }, (type && { type })), (search && {
                OR: [
                    { name: { contains: search } },
                    { employeeId: { contains: search } },
                ],
            }));
            const [data, total] = await Promise.all([
                this.model.findMany({
                    where,
                    select: {
                        id: true,
                        name: true,
                        employeeId: true,
                        type: true,
                        department: {
                            select: {
                                name: true,
                            },
                        },
                    },
                    skip,
                    take: limit,
                    orderBy: { createdAt: "desc" },
                }),
                this.model.count({ where }),
            ]);
            return [data, total];
        }
        catch (error) {
            this.handleError("getFilteredEmployees", error);
        }
    }
    async softDelete(id, employee) {
        try {
            if (!employee)
                return;
            await this.model.update({
                where: { id },
                data: {
                    isDeleted: true,
                    email: employee.email
                        ? `deleted_${Date.now()}_${employee.email}`
                        : null,
                    employeeId: employee.employeeId
                        ? `deleted_${Date.now()}_${employee.employeeId}`
                        : null,
                    civilId: employee.civilId
                        ? `deleted_${Date.now()}_${employee.civilId}`
                        : null,
                },
            });
        }
        catch (error) {
            this.handleError("softDelete", error);
        }
    }
};
exports.EmployeeRepository = EmployeeRepository;
exports.EmployeeRepository = EmployeeRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], EmployeeRepository);
//# sourceMappingURL=employee.repository.js.map