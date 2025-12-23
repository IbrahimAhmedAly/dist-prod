"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingMapper = void 0;
class BookingMapper {
    static toResponseDto(booking, message) {
        return {
            id: booking.id,
            message: message.en,
        };
    }
    static toBookingFriendResponseDto(bookingFriend, message) {
        return {
            id: bookingFriend.id,
            name: bookingFriend.name,
            grade: bookingFriend.grade,
            phone: bookingFriend.phone,
            bookingId: bookingFriend.bookingId,
            message: message,
        };
    }
}
exports.BookingMapper = BookingMapper;
//# sourceMappingURL=booking.mapper.js.map