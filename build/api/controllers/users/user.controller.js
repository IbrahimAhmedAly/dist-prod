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
exports.UserController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let UserController = class UserController {
    constructor(userService) {
        this.userService = userService;
        this.deleteUser = async (req, res) => {
            try {
                await this.userService.deleteUser(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.users.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.users.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getUserById = async (req, res) => {
            try {
                const user = await this.userService.getUserById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, user, messages_1.messages.users.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.users.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllUsers = async (req, res) => {
            try {
                const result = await this.userService.getAllUsers({
                    page: req.query.page ? Number(req.query.page) : undefined,
                    limit: req.query.limit ? Number(req.query.limit) : undefined,
                    search: req.query.search,
                    userTypes: req.query.userTypes,
                    platforms: req.query.platforms,
                    isActive: req.query.isActive === "true"
                        ? true
                        : req.query.isActive === "false"
                            ? false
                            : undefined,
                });
                success_interceptor_1.SuccessInterceptor.send(res, result, messages_1.messages.users.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.users.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.UserController = UserController;
exports.UserController = UserController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IUserService")),
    __metadata("design:paramtypes", [Object])
], UserController);
//# sourceMappingURL=user.controller.js.map