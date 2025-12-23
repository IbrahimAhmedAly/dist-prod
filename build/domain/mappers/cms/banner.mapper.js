"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BannerMapper = void 0;
class BannerMapper {
    static toDto(entity) {
        return {
            id: entity.id,
            image: entity.image,
            textEn: entity.textEn,
            textAr: entity.textAr,
            hasText: entity.hasText,
            hasButton: entity.hasButton,
            bannerPlatform: entity.bannerPlatform,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
    static toDtoList(entities) {
        return entities.map(this.toDto);
    }
}
exports.BannerMapper = BannerMapper;
//# sourceMappingURL=banner.mapper.js.map