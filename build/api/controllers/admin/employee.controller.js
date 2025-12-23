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
exports.EmployeeController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let EmployeeController = class EmployeeController {
    constructor(employeeService) {
        this.employeeService = employeeService;
        this.createEmployee = async (req, res) => {
            try {
                await this.employeeService.createEmployee(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.employees.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.employees.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateEmployee = async (req, res) => {
            try {
                await this.employeeService.updateEmployee(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.employees.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.employees.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteEmployee = async (req, res) => {
            try {
                await this.employeeService.deleteEmployee(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.employees.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.employees.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getEmployeeById = async (req, res) => {
            try {
                const employee = await this.employeeService.getEmployeeById(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, employee, messages_1.messages.employees.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.employees.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getAllEmployees = async (req, res) => {
            try {
                const employees = await this.employeeService.getAllEmployees(req.query);
                success_interceptor_1.SuccessInterceptor.send(res, employees, messages_1.messages.employees.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.employees.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.getFilteredEmployees = async (req, res) => {
            try {
                const employees = await this.employeeService.getFilteredEmployees(req.query);
                success_interceptor_1.SuccessInterceptor.send(res, employees, messages_1.messages.employees.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.employees.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.EmployeeController = EmployeeController;
exports.EmployeeController = EmployeeController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IEmployeeService")),
    __metadata("design:paramtypes", [Object])
], EmployeeController);
//# sourceMappingURL=employee.controller.js.map