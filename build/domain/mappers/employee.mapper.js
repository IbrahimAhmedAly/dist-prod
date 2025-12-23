"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeMapper = void 0;
const file_type_enum_1 = require("@/domain/enums/file-type.enum");
const payment_method_enum_1 = require("@/domain/enums/payment-method.enum");
const academic_degree_enum_1 = require("@/domain/enums/academic-degree.enum");
class EmployeeMapper {
    static toListItemDto(employee) {
        var _a, _b, _c, _d;
        return {
            id: employee.id,
            name: employee.name,
            employeeId: employee.employeeId,
            email: employee.email,
            phoneNumber: employee.phoneNumber,
            departmentName: ((_a = employee.department) === null || _a === void 0 ? void 0 : _a.name) || "",
            jobTitleName: ((_c = (_b = employee.jobInfo) === null || _b === void 0 ? void 0 : _b.jobTitle) === null || _c === void 0 ? void 0 : _c.name) || "",
            salary: ((_d = employee.jobInfo) === null || _d === void 0 ? void 0 : _d.salary) || 0,
            civilId: employee.civilId,
            isActive: employee.isActive,
        };
    }
    static toListDtoArray(employees) {
        return employees.map((employee) => this.toListItemDto(employee));
    }
    static toDetailDto(employee) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9;
        const personalInfo = {
            id: employee.id,
            name: employee.name,
            email: employee.email,
            phoneNumber: employee.phoneNumber,
            nationality: employee.nationality,
            passportNumber: employee.passportNumber,
            passportExpiry: employee.passportExpiry,
            civilId: employee.civilId,
            civilIdKey: `civilId/${employee.civilId}.pdf`,
            civilIdExpiry: employee.civilIdExpiry,
            address: employee.address,
            joiningDate: employee.joiningDate,
            iban: employee.iban,
            photoKey: employee.photoKey,
            type: employee.type,
            department: {
                id: employee.department.id,
                name: employee.department.name,
            },
            branch: {
                id: employee.branch.id,
                name: employee.branch.name,
            },
            isActive: employee.isActive,
        };
        const academicInfo = {
            academicDegree: ((_a = employee.academicInfo) === null || _a === void 0 ? void 0 : _a.academicDegree) || academic_degree_enum_1.AcademicDegree.OTHER,
            specialization: ((_b = employee.academicInfo) === null || _b === void 0 ? void 0 : _b.specialization) || "",
            university: ((_c = employee.academicInfo) === null || _c === void 0 ? void 0 : _c.university) || "",
            yearsOfExperience: ((_d = employee.academicInfo) === null || _d === void 0 ? void 0 : _d.yearsOfExperience) || 0,
            teachingCertificates: ((_g = (_f = (_e = employee.academicInfo) === null || _e === void 0 ? void 0 : _e.files) === null || _f === void 0 ? void 0 : _f.filter((file) => file.fileType === file_type_enum_1.FileType.TEACHING_CERTIFICATE)) === null || _g === void 0 ? void 0 : _g.map((file) => file.key)) || [],
            additionalLicenses: ((_k = (_j = (_h = employee.academicInfo) === null || _h === void 0 ? void 0 : _h.files) === null || _j === void 0 ? void 0 : _j.filter((file) => file.fileType === file_type_enum_1.FileType.ADDITIONAL_LICENSE && file.expiryDate)) === null || _k === void 0 ? void 0 : _k.map((file) => ({
                key: file.key,
                expiryDate: file.expiryDate,
            }))) || [],
        };
        const jobInfo = {
            salary: ((_l = employee.jobInfo) === null || _l === void 0 ? void 0 : _l.salary) || 0,
            annualVacation: ((_m = employee.jobInfo) === null || _m === void 0 ? void 0 : _m.annualVacation) || 0,
            paymentMethod: ((_o = employee.jobInfo) === null || _o === void 0 ? void 0 : _o.paymentMethod) || payment_method_enum_1.PaymentMethod.BANK_TRANSFER,
            branchId: ((_p = employee.jobInfo) === null || _p === void 0 ? void 0 : _p.branchId) || "",
            fingerprintId: ((_q = employee.jobInfo) === null || _q === void 0 ? void 0 : _q.fingerprintId) || "",
            clockIn: ((_r = employee.jobInfo) === null || _r === void 0 ? void 0 : _r.clockIn) || "",
            clockOut: ((_s = employee.jobInfo) === null || _s === void 0 ? void 0 : _s.clockOut) || "",
            jobTitle: {
                id: ((_u = (_t = employee.jobInfo) === null || _t === void 0 ? void 0 : _t.jobTitle) === null || _u === void 0 ? void 0 : _u.id) || "",
                name: ((_w = (_v = employee.jobInfo) === null || _v === void 0 ? void 0 : _v.jobTitle) === null || _w === void 0 ? void 0 : _w.name) || "",
            },
            role: {
                id: ((_y = (_x = employee.jobInfo) === null || _x === void 0 ? void 0 : _x.role) === null || _y === void 0 ? void 0 : _y.id) || "",
                name: ((_0 = (_z = employee.jobInfo) === null || _z === void 0 ? void 0 : _z.role) === null || _0 === void 0 ? void 0 : _0.name) || "",
            },
            workShift: {
                id: ((_2 = (_1 = employee.jobInfo) === null || _1 === void 0 ? void 0 : _1.workShift) === null || _2 === void 0 ? void 0 : _2.id) || "",
                name: ((_4 = (_3 = employee.jobInfo) === null || _3 === void 0 ? void 0 : _3.workShift) === null || _4 === void 0 ? void 0 : _4.name) || "",
            },
            contractType: {
                id: ((_6 = (_5 = employee.jobInfo) === null || _5 === void 0 ? void 0 : _5.contractType) === null || _6 === void 0 ? void 0 : _6.id) || "",
                name: ((_8 = (_7 = employee.jobInfo) === null || _7 === void 0 ? void 0 : _7.contractType) === null || _8 === void 0 ? void 0 : _8.name) || "",
            },
        };
        // Map custody information
        const custodies = ((_9 = employee.custodies) === null || _9 === void 0 ? void 0 : _9.map((custody) => {
            var _a;
            return ({
                id: custody.id,
                custodyName: custody.custodyName,
                type: custody.type,
                serialNumber: custody.serialNumber || undefined,
                status: custody.status,
                custodyType: {
                    id: custody.custodyType.id,
                    name: custody.custodyType.name || custody.custodyType.id,
                },
                items: ((_a = custody.items) === null || _a === void 0 ? void 0 : _a.map((item) => ({
                    id: item.id,
                    item: item.item,
                }))) || [],
            });
        })) || [];
        return {
            personalInfo,
            academicInfo,
            jobInfo,
            custodies: custodies.length > 0 ? custodies : undefined,
        };
    }
}
exports.EmployeeMapper = EmployeeMapper;
//# sourceMappingURL=employee.mapper.js.map