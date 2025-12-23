"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgramCardMapper = void 0;
class ProgramCardMapper {
    static toListItemDto(card) {
        return {
            id: card.id,
            title: card.title,
            description: card.description,
            image: card.image,
            type: card.type,
            createdAt: card.createdAt,
        };
    }
    static toDetailDto(card) {
        return {
            id: card.id,
            title: card.title,
            description: card.description,
            image: card.image,
            type: card.type,
            createdAt: card.createdAt,
            updatedAt: card.updatedAt,
        };
    }
    static toListItemDtoArray(cards) {
        return cards.map((card) => this.toListItemDto(card));
    }
    static toDetailDtoArray(cards) {
        return cards.map((card) => this.toDetailDto(card));
    }
}
exports.ProgramCardMapper = ProgramCardMapper;
//# sourceMappingURL=program-card.mapper.js.map