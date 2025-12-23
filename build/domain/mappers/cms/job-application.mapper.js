"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobApplicationMapper = void 0;
class JobApplicationMapper {
    static toDto(entity, position) {
        return {
            id: entity.id,
            firstName: entity.firstName,
            lastName: entity.lastName,
            jobTitle: entity.jobTitle,
            position: {
                id: position.id,
                name: position.name,
            },
            phone: entity.phone,
            email: entity.email,
            cv: entity.cv,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoList(entities, positions) {
        return entities.map((entity) => this.toDto(entity, positions[entity.positionId]));
    }
}
exports.JobApplicationMapper = JobApplicationMapper;
//# sourceMappingURL=job-application.mapper.js.map