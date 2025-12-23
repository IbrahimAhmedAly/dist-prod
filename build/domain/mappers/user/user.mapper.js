"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMapper = void 0;
class UserMapper {
    static toListItemDto(user) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            userType: user.userType,
            status: user.status,
            isActive: user.isActive,
            language: user.language,
            platform: user.platform,
            createdAt: user.createdAt,
        };
    }
    static toDetailDto(user) {
        return this.toListItemDto(user);
    }
    static toListDtoArray(users) {
        return users.map((user) => this.toListItemDto(user));
    }
}
exports.UserMapper = UserMapper;
//# sourceMappingURL=user.mapper.js.map