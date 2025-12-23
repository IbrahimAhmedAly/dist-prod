"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobTitleMapper = void 0;
class JobTitleMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            name: entity.name,
            description: entity.description,
            color: entity.color,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoList(entities) {
        return entities.map(this.toDto);
    }
}
exports.JobTitleMapper = JobTitleMapper;
//# sourceMappingURL=job-title.mapper.js.map