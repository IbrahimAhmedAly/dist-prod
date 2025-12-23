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
exports.ContractTypeController = void 0;
const tsyringe_1 = require("tsyringe");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ContractTypeController = class ContractTypeController {
    constructor(contractTypeService) {
        this.contractTypeService = contractTypeService;
        this.createContractType = async (req, res) => {
            try {
                const contractType = await this.contractTypeService.createContractType(req.body);
                success_interceptor_1.SuccessInterceptor.send(res, contractType, messages_1.messages.contractTypes.created, 201);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.contractTypes.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.updateContractType = async (req, res) => {
            try {
                const contractType = await this.contractTypeService.updateContractType(req.params.id, req.body);
                success_interceptor_1.SuccessInterceptor.send(res, contractType, messages_1.messages.contractTypes.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.contractTypes.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteContractType = async (req, res) => {
            try {
                await this.contractTypeService.deleteContractType(req.params.id);
                success_interceptor_1.SuccessInterceptor.send(res, undefined, messages_1.messages.contractTypes.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.contractTypes.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
        this.getContractTypes = async (req, res) => {
            try {
                const contractTypes = await this.contractTypeService.getAllContractTypes();
                success_interceptor_1.SuccessInterceptor.send(res, contractTypes, messages_1.messages.contractTypes.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, messages_1.messages.contractTypes.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ContractTypeController = ContractTypeController;
exports.ContractTypeController = ContractTypeController = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("IContractTypeService")),
    __metadata("design:paramtypes", [Object])
], ContractTypeController);
//# sourceMappingURL=contract-type.controller.js.map