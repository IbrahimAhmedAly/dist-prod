"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const tsyringe_1 = require("tsyringe");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const database_1 = require("@/infrastructure/database");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
        this.login = async (req, res) => {
            try {
                const { email, password } = req.body;
                if (!email || !password) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Email and password are required.", 400);
                }
                const existingAdmin = await database_1.prismaService.prisma.adminUser.findUnique({
                    where: { email },
                });
                if (!existingAdmin) {
                    error_interceptor_1.ErrorInterceptor.send(res, "User not found", 404);
                    return;
                }
                const isPasswordValid = await bcryptjs_1.default.compare(password, existingAdmin.password);
                if (!isPasswordValid) {
                    error_interceptor_1.ErrorInterceptor.send(res, "Invalid credentials", 401);
                }
                const token = jsonwebtoken_1.default.sign({ id: existingAdmin.id, email: existingAdmin.email }, "P&7@!2V$gk9R&*8ZkjxQwC3bB1s9T#8PzM", { expiresIn: "1h" });
                success_interceptor_1.SuccessInterceptor.send(res, { token }, "Login successful");
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to login", 500, undefined, error);
                }
            }
        };
    }
};
exports.AuthController = AuthController;
exports.AuthController = AuthController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IAuthService")),
    __metadata("design:paramtypes", [Object])
], AuthController);
//# sourceMappingURL=auth.controller.js.map