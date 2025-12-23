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
exports.ModuleController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
let ModuleController = class ModuleController {
    constructor(moduleService) {
        this.moduleService = moduleService;
        this.getModules = async (req, res) => {
            try {
                const modules = await this.moduleService.getAllModules();
                success_interceptor_1.SuccessInterceptor.send(res, modules, "Modules retrieved successfully");
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, "Failed to retrieve modules", 500, undefined, error);
            }
        };
    }
};
exports.ModuleController = ModuleController;
exports.ModuleController = ModuleController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IModuleService")),
    __metadata("design:paramtypes", [Object])
], ModuleController);
//# sourceMappingURL=module.controller.js.map