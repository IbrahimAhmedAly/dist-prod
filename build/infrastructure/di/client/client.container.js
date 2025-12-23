"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const tsyringe_1 = require("tsyringe");
const auth_repository_1 = require("@/infrastructure/database/repositories/client/auth.repository");
const userRepository_1 = require("@/infrastructure/database/repositories/client/userRepository");
const password_reset_repository_1 = require("@/infrastructure/database/repositories/client/password-reset.repository");
// Import services
const auth_service_1 = require("@/domain/services/client/auth.service");
const token_service_1 = require("@/domain/services/common/token.service");
const auth_controller_1 = require("@/api/controllers/client/auth.controller");
const email_service_1 = require("@/domain/services/common/email.service");
tsyringe_1.container.registerSingleton("AuthRepository", auth_repository_1.AuthRepository);
tsyringe_1.container.registerSingleton("UserRepository", userRepository_1.UserRepository);
tsyringe_1.container.registerSingleton("PasswordResetRepository", password_reset_repository_1.PasswordResetRepository);
// Bookings
const booking_repository_1 = require("@/infrastructure/database/repositories/client/booking.repository");
const booking_service_1 = require("@/domain/services/client/booking.service");
// imports of the students
const student_repository_1 = require("@/infrastructure/database/repositories/client/student.repository");
const student_service_1 = require("@/domain/services/client/student.service");
// Register services
tsyringe_1.container.registerSingleton("IAuthService", auth_service_1.AuthService);
tsyringe_1.container.registerSingleton("ITokenService", token_service_1.TokenService);
tsyringe_1.container.registerSingleton(auth_controller_1.AuthController);
tsyringe_1.container.registerSingleton(email_service_1.EmailService);
tsyringe_1.container.registerSingleton("BookingRepository", booking_repository_1.BookingRepository);
tsyringe_1.container.registerSingleton("IBookingService", booking_service_1.BookingService);
tsyringe_1.container.registerSingleton("StudentRepository", student_repository_1.StudentRepository);
tsyringe_1.container.registerSingleton("IStudentService", student_service_1.StudentService);
// Import repositories
const category_repository_1 = require("@/infrastructure/database/repositories/client/category.repository");
const ecommerce_service_1 = require("@/domain/services/client/ecommerce.service");
tsyringe_1.container.registerSingleton("CategoryRepository", category_repository_1.CategoryRepository);
tsyringe_1.container.registerSingleton("IEcommerceService", ecommerce_service_1.EcommerceService);
const cart_repository_1 = require("@/infrastructure/database/repositories/client/cart.repository");
const cart_service_1 = require("@/domain/services/client/cart.service");
tsyringe_1.container.registerSingleton("CartRepository", cart_repository_1.CartRepository);
tsyringe_1.container.registerSingleton("ICartService", cart_service_1.CartService);
// Teacher Reservations
const teacher_reservation_repository_1 = require("@/infrastructure/database/repositories/client/teacher-reservation.repository");
const teacher_reservation_service_1 = require("@/domain/services/client/teacher-reservation.service");
const teacher_reservation_controller_1 = require("@/api/controllers/client/teacher-reservation.controller");
tsyringe_1.container.registerSingleton("TeacherReservationRepository", teacher_reservation_repository_1.TeacherReservationRepository);
tsyringe_1.container.registerSingleton("ITeacherReservationService", teacher_reservation_service_1.TeacherReservationService);
tsyringe_1.container.registerSingleton(teacher_reservation_controller_1.TeacherReservationController);
//# sourceMappingURL=client.container.js.map