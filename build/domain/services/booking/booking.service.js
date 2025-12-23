"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
let BookingService = class BookingService {
    async getAllBookings(params) {
        const { bookingType, page = 1, limit = 10 } = params;
        const skip = (page - 1) * limit;
        // Build where condition
        const where = {};
        if (bookingType) {
            where.bookingType = bookingType;
        }
        // Execute the queries directly using prisma
        const [bookings, total] = await Promise.all([
            index_1.prismaService.prisma.booking.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            phoneNumber: true,
                        },
                    },
                    program: true,
                    bookingStudents: {
                        include: {
                            student: true,
                        },
                    },
                    bookingSubjects: {
                        include: {
                            subject: true,
                        },
                    },
                    bookingFriends: true,
                },
            }),
            index_1.prismaService.prisma.booking.count({ where }),
        ]);
        const totalPages = Math.ceil(total / limit);
        return {
            data: bookings,
            pagination: {
                page,
                limit,
                totalItems: total,
                totalPages,
            },
        };
    }
    async deleteBooking(id) {
        // Check if booking exists
        const booking = await index_1.prismaService.prisma.booking.findUnique({
            where: { id },
        });
        if (!booking) {
            throw new Error("Booking not found");
        }
        // Delete the booking
        await index_1.prismaService.prisma.booking.delete({
            where: { id },
        });
    }
};
exports.BookingService = BookingService;
exports.BookingService = BookingService = __decorate([
    (0, tsyringe_1.injectable)()
], BookingService);
//# sourceMappingURL=booking.service.js.map