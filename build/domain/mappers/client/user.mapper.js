"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMapper = void 0;
class UserMapper {
    /**
     * Map User entity to UserDto
     */
    static toDto(user) {
        return {
            id: user.id,
            phoneNumber: user.phoneNumber,
            email: user.email,
            userType: user.userType,
            status: user.status,
            isActive: user.isActive,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }
    /**
     * Map array of User entities to array of UserDtos
     */
    static toDtoArray(users) {
        return users.map((user) => this.toDto(user));
    }
}
exports.UserMapper = UserMapper;
//# sourceMappingURL=user.mapper.js.map