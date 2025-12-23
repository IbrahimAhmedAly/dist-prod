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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.POSRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let POSRepository = class POSRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("pOS");
    }
    async createWithTranslationsAndEmployees(data) {
        var _a;
        try {
            const { translations, employees } = data, posData = __rest(data, ["translations", "employees"]);
            // Create POS with translations and employees
            const pos = await this.model.create({
                data: Object.assign(Object.assign(Object.assign(Object.assign({}, posData), { isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true }), (translations &&
                    translations.length > 0 && {
                    translations: {
                        create: translations.map((t) => ({
                            languageId: t.languageId,
                            name: t.name,
                        })),
                    },
                })), { 
                    // Create POS employees
                    employees: {
                        create: employees.map((emp) => ({
                            employeeId: emp.employeeId,
                            username: emp.username,
                            password: emp.password, // Note: In a real app, ensure this is hashed
                        })),
                    } }),
            });
            return pos.id;
        }
        catch (error) {
            this.handleError("createWithTranslationsAndEmployees", error);
        }
    }
    async updateWithTranslationsAndEmployees(id, data) {
        try {
            const { translations, employees } = data, posData = __rest(data, ["translations", "employees"]);
            // Start a transaction to handle multiple operations
            await this.prisma.$transaction(async (tx) => {
                // Update POS data
                await tx.pOS.update({
                    where: { id },
                    data: posData,
                });
                // Update translations if provided
                if (translations && translations.length > 0) {
                    // Get existing translations to compare
                    const existingTranslations = await tx.pOSTranslation.findMany({
                        where: { posId: id },
                    });
                    // Process each translation
                    for (const translation of translations) {
                        const existingTranslation = existingTranslations.find((t) => t.languageId === translation.languageId);
                        if (existingTranslation) {
                            // Update existing translation
                            await tx.pOSTranslation.update({
                                where: { id: existingTranslation.id },
                                data: { name: translation.name },
                            });
                        }
                        else {
                            // Create new translation
                            await tx.pOSTranslation.create({
                                data: {
                                    posId: id,
                                    languageId: translation.languageId,
                                    name: translation.name,
                                },
                            });
                        }
                    }
                }
                // Update employees if provided
                if (employees && employees.length > 0) {
                    // Handle each employee individually
                    for (const emp of employees) {
                        if (emp.id) {
                            // Update existing employee
                            await tx.pOSEmployee.update({
                                where: { id: emp.id },
                                data: {
                                    employeeId: emp.employeeId,
                                    username: emp.username,
                                    password: emp.password,
                                },
                            });
                        }
                        else {
                            // Create new employee
                            await tx.pOSEmployee.create({
                                data: {
                                    posId: id,
                                    employeeId: emp.employeeId,
                                    username: emp.username,
                                    password: emp.password,
                                },
                            });
                        }
                    }
                }
            });
        }
        catch (error) {
            this.handleError("updateWithTranslationsAndEmployees", error);
        }
    }
    // Override the delete method to implement soft delete
    async delete(id) {
        // Use the update method from base repository to set isActive = false
        return this.update(id, { isActive: false });
    }
    // Override findById to include relations
    async findById(id) {
        try {
            const includeClause = {
                branch: true,
                employees: {
                    include: {
                        employee: true,
                    },
                },
                // Always include all translations for detail view
                translations: true,
            };
            const pos = await this.model.findUnique({
                where: { id },
                include: includeClause,
            });
            return pos;
        }
        catch (error) {
            this.handleError("findById", error);
            return null;
        }
    }
    async findAllWithRelations(params) {
        try {
            const { page = 1, limit = 10, search, searchFields = ["name", "email", "phoneNumber"], filters = {}, orderBy, lang = "en", } = params;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            // Build where clause
            let whereClause = Object.assign({}, filters);
            // Search in both main name and translations
            if (search) {
                const searchConditions = searchFields.map((field) => ({
                    [field]: {
                        contains: search,
                        mode: "insensitive",
                    },
                }));
                if (searchFields.includes("name")) {
                    searchConditions.push({
                        translations: {
                            some: {
                                name: {
                                    contains: search,
                                    mode: "insensitive",
                                },
                            },
                        },
                    });
                }
                whereClause.OR = searchConditions;
            }
            const includeClause = Object.assign({ branch: true }, (lang !== "en" && {
                translations: {
                    where: {
                        languageId: lang,
                    },
                },
            }));
            const [items, total] = await Promise.all([
                this.model.findMany({
                    where: whereClause,
                    skip,
                    take,
                    orderBy: orderBy || { createdAt: "desc" },
                    include: includeClause,
                }),
                this.model.count({ where: whereClause }),
            ]);
            return [items, total];
        }
        catch (error) {
            this.handleError("findAllWithRelations", error);
        }
    }
    async findPOSWithEmployees(id, lang = "en") {
        try {
            const includeClause = {
                employees: {
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                },
            };
            // Only include translations for non-English languages
            if (lang !== "en") {
                includeClause.translations = {
                    where: {
                        languageId: lang,
                    },
                };
            }
            const pos = await this.model.findUnique({
                where: { id },
                include: includeClause,
            });
            return pos;
        }
        catch (error) {
            this.handleError("findPOSWithEmployees", error);
            return null;
        }
    }
};
exports.POSRepository = POSRepository;
exports.POSRepository = POSRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], POSRepository);
//# sourceMappingURL=pos.repository.js.map