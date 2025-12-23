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
exports.ContactService = void 0;
const tsyringe_1 = require("tsyringe");
const contact_repository_1 = require("@/infrastructure/database/repositories/cms/contact.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
let ContactService = class ContactService {
    constructor(contactRepository) {
        this.contactRepository = contactRepository;
    }
    async getContact() {
        const contact = await this.contactRepository.getFirst();
        if (!contact) {
            throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.contact.errors.notFound);
        }
        return contact;
    }
    async saveOrUpdate(data) {
        const existing = await this.contactRepository.getFirst();
        if (existing) {
            return this.contactRepository.update(existing.id, data);
        }
        return this.contactRepository.create(data);
    }
};
exports.ContactService = ContactService;
exports.ContactService = ContactService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("ContactRepository")),
    __metadata("design:paramtypes", [contact_repository_1.ContactRepository])
], ContactService);
//# sourceMappingURL=contact.service.js.map