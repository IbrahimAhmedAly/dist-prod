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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherAuthController = void 0;
const tsyringe_1 = require("tsyringe");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
let TeacherAuthController = class TeacherAuthController {
    constructor(teacherAuthService) {
        this.teacherAuthService = teacherAuthService;
        /**
         * First step of login - validate credentials and generate OTP
         */
        this.login = async (req, res) => {
            try {
                const result = await this.teacherAuthService.login(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, result, "OTP sent successfully", 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to login", 500, undefined, error);
                }
            }
        };
        /**
         * Complete login by verifying OTP
         */
        this.completeLogin = async (req, res) => {
            try {
                const tokenResponse = await this.teacherAuthService.completeLogin(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, tokenResponse, "Login successful", 200);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, "Failed to complete login", 500, undefined, error);
                }
            }
        };
    }
};
exports.TeacherAuthController = TeacherAuthController;
exports.TeacherAuthController = TeacherAuthController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ITeacherAuthService")),
    __metadata("design:paramtypes", [Object])
], TeacherAuthController);
//# sourceMappingURL=auth.controller.js.map