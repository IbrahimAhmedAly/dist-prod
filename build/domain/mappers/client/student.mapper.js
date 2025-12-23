"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentMapper = void 0;
class StudentMapper {
    static toResponseDto(student, message) {
        var _a;
        return {
            id: student.id,
            studentName: student.studentName,
            parentName: student.parentName,
            phoneNumber: student.phoneNumber,
            civilId: student.civilId,
            relationship: student.relationship,
            grade: student.grade,
            birthdate: student.birthdate,
            gender: student.gender,
            nationality: student.nationality,
            school: student.school,
            address: student.address,
            zoneId: student.zoneId,
            zoneName: (_a = student.zone) === null || _a === void 0 ? void 0 : _a.name,
            profileImage: student.profileImage,
            // New optional fields
            medicalIssueStatus: student.medicalIssueStatus,
            pickupMethod: student.pickupMethod,
            createdAt: student.createdAt,
            updatedAt: student.updatedAt,
        };
    }
    static toListResponseDto(student) {
        return {
            id: student.id,
            studentName: student.studentName,
            civilId: student.civilId,
            grade: student.grade,
            gender: student.gender,
            nationality: student.nationality,
            profileImage: student.profileImage,
            // New optional fields
            medicalIssueStatus: student.medicalIssueStatus,
            pickupMethod: student.pickupMethod,
        };
    }
}
exports.StudentMapper = StudentMapper;
//# sourceMappingURL=student.mapper.js.map