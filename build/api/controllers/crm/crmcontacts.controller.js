"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsController = void 0;
const tsyringe_1 = require("tsyringe");
const index_1 = require("@/infrastructure/database/index");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const contactMessages = {
    created: {
        en: "Contact created successfully",
        ar: "تم إنشاء جهة الاتصال بنجاح",
    },
    updated: {
        en: "Contact updated successfully",
        ar: "تم تحديث جهة الاتصال بنجاح",
    },
    deleted: {
        en: "Contact deleted successfully",
        ar: "تم حذف جهة الاتصال بنجاح",
    },
    retrieved: {
        en: "Contacts retrieved successfully",
        ar: "تم استرجاع جهات الاتصال بنجاح",
    },
    errors: {
        createFailed: {
            en: "Failed to create contact",
            ar: "فشل في إنشاء جهة الاتصال",
        },
        updateFailed: {
            en: "Failed to update contact",
            ar: "فشل في تحديث جهة الاتصال",
        },
        deleteFailed: {
            en: "Failed to delete contact",
            ar: "فشل في حذف جهة الاتصال",
        },
        retrieveFailed: {
            en: "Failed to retrieve contacts",
            ar: "فشل في استرجاع جهات الاتصال",
        },
        contactNotFound: {
            en: "Contact not found",
            ar: "جهة الاتصال غير موجودة",
        },
        emailAlreadyExists: {
            en: "A contact with this email already exists",
            ar: "توجد جهة اتصال بهذا البريد الإلكتروني بالفعل",
        },
        phoneAlreadyExists: {
            en: "A contact with this phone number already exists",
            ar: "توجد جهة اتصال بهذا الرقم بالفعل",
        },
    },
};
let ContactsController = class ContactsController {
    constructor() {
        // Check if email already exists for different contact
        this.checkEmailExists = async (email, excludeId) => {
            const existingContact = await index_1.prismaService.prisma.crmContact.findFirst({
                where: Object.assign({ clientEmail: email, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingContact;
        };
        // Check if phone already exists for different contact
        this.checkPhoneExists = async (phone, excludeId) => {
            const existingContact = await index_1.prismaService.prisma.crmContact.findFirst({
                where: Object.assign({ clientPhone: phone, isActive: true }, (excludeId && { id: { not: excludeId } })),
            });
            return !!existingContact;
        };
        this.createContact = async (req, res) => {
            const lang = res.locals.lang || "en";
            const data = req.body;
            try {
                // Check if email already exists
                const emailExists = await this.checkEmailExists(data.clientEmail);
                if (emailExists) {
                    throw new ApplicationError_1.ApplicationError(contactMessages.errors.emailAlreadyExists, 400);
                }
                // Check if phone already exists
                const phoneExists = await this.checkPhoneExists(data.clientPhone);
                if (phoneExists) {
                    throw new ApplicationError_1.ApplicationError(contactMessages.errors.phoneAlreadyExists, 400);
                }
                // Create contact
                const contact = await index_1.prismaService.prisma.crmContact.create({
                    data: {
                        clientName: data.clientName,
                        clientPhone: data.clientPhone,
                        clientEmail: data.clientEmail,
                        fileUploadKey: data.fileUploadKey,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, contact, contactMessages.created);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, contactMessages.errors.createFailed, 500, undefined, error);
                }
            }
        };
        this.getContacts = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { search, page, limit, sortBy, sortOrder } = req.query;
            try {
                // Parse pagination parameters
                const pageNumber = parseInt(page) || 1;
                const limitNumber = parseInt(limit) || 10;
                const skip = (pageNumber - 1) * limitNumber;
                // Build filter conditions
                const where = {
                    isActive: true,
                };
                // Search functionality
                if (search) {
                    const searchString = search;
                    where.OR = [
                        { clientName: { contains: searchString, mode: "insensitive" } },
                        { clientEmail: { contains: searchString, mode: "insensitive" } },
                        { clientPhone: { contains: searchString, mode: "insensitive" } },
                    ];
                }
                // Build sorting
                const sortField = sortBy || "createdAt";
                const sortDirection = sortOrder || "desc";
                const orderBy = {
                    [sortField]: sortDirection,
                };
                // Get total count for pagination
                const total = await index_1.prismaService.prisma.crmContact.count({ where });
                // Fetch paginated contacts
                const contacts = await index_1.prismaService.prisma.crmContact.findMany({
                    where,
                    orderBy,
                    skip,
                    take: limitNumber,
                });
                // Format response with pagination
                const response = {
                    items: contacts,
                    pagination: {
                        page: pageNumber,
                        limit: limitNumber,
                        totalItems: total,
                        totalPages: Math.ceil(total / limitNumber),
                    },
                    // Add summary statistics
                    summary: {
                        totalActive: total,
                    },
                };
                success_interceptor_1.SuccessInterceptor.send(res, response, contactMessages.retrieved);
            }
            catch (error) {
                error_interceptor_1.ErrorInterceptor.send(res, contactMessages.errors.retrieveFailed, 500, undefined, error);
            }
        };
        this.getContactById = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Get contact by id
                const contact = await index_1.prismaService.prisma.crmContact.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!contact) {
                    throw new ApplicationError_1.ApplicationError(contactMessages.errors.contactNotFound, 404);
                }
                success_interceptor_1.SuccessInterceptor.send(res, contact, contactMessages.retrieved);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, contactMessages.errors.retrieveFailed, 500, undefined, error);
                }
            }
        };
        this.updateContact = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            const data = req.body;
            try {
                // Find existing contact
                const existingContact = await index_1.prismaService.prisma.crmContact.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!existingContact) {
                    throw new ApplicationError_1.ApplicationError(contactMessages.errors.contactNotFound, 404);
                }
                // Check if email already exists (if email is being updated)
                if (data.clientEmail &&
                    data.clientEmail !== existingContact.clientEmail) {
                    const emailExists = await this.checkEmailExists(data.clientEmail, id);
                    if (emailExists) {
                        throw new ApplicationError_1.ApplicationError(contactMessages.errors.emailAlreadyExists, 400);
                    }
                }
                // Check if phone already exists (if phone is being updated)
                if (data.clientPhone &&
                    data.clientPhone !== existingContact.clientPhone) {
                    const phoneExists = await this.checkPhoneExists(data.clientPhone, id);
                    if (phoneExists) {
                        throw new ApplicationError_1.ApplicationError(contactMessages.errors.phoneAlreadyExists, 400);
                    }
                }
                // Build update data
                const updateData = {};
                if (data.clientName !== undefined)
                    updateData.clientName = data.clientName;
                if (data.clientPhone !== undefined)
                    updateData.clientPhone = data.clientPhone;
                if (data.clientEmail !== undefined)
                    updateData.clientEmail = data.clientEmail;
                if (data.fileUploadKey !== undefined)
                    updateData.fileUploadKey = data.fileUploadKey;
                // Update contact
                const updatedContact = await index_1.prismaService.prisma.crmContact.update({
                    where: { id },
                    data: updateData,
                });
                success_interceptor_1.SuccessInterceptor.send(res, updatedContact, contactMessages.updated);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, contactMessages.errors.updateFailed, 500, undefined, error);
                }
            }
        };
        this.deleteContact = async (req, res) => {
            const lang = res.locals.lang || "en";
            const { id } = req.params;
            try {
                // Find contact to ensure it exists
                const contact = await index_1.prismaService.prisma.crmContact.findFirst({
                    where: {
                        id,
                        isActive: true,
                    },
                });
                if (!contact) {
                    throw new ApplicationError_1.ApplicationError(contactMessages.errors.contactNotFound, 404);
                }
                // Create timestamp for unique identifiers
                const timestamp = Date.now();
                // Soft delete by setting isActive to false and append timestamp to email/phone
                await index_1.prismaService.prisma.crmContact.update({
                    where: { id },
                    data: {
                        isActive: false,
                        clientEmail: `${contact.clientEmail}-${timestamp}`,
                        clientPhone: `${contact.clientPhone}-${timestamp}`,
                    },
                });
                success_interceptor_1.SuccessInterceptor.send(res, { id }, contactMessages.deleted);
            }
            catch (error) {
                if (error instanceof ApplicationError_1.ApplicationError) {
                    error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
                }
                else {
                    error_interceptor_1.ErrorInterceptor.send(res, contactMessages.errors.deleteFailed, 500, undefined, error);
                }
            }
        };
    }
};
exports.ContactsController = ContactsController;
exports.ContactsController = ContactsController = __decorate([
    (0, tsyringe_1.injectable)()
], ContactsController);
//# sourceMappingURL=crmcontacts.controller.js.map