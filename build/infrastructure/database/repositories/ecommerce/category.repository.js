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
exports.CategoryRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let CategoryRepository = class CategoryRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("category");
    }
    async createCategory(data, translations) {
        try {
            await this.prisma.$transaction(async (tx) => {
                var _a;
                const category = await tx.category.create({
                    data: {
                        name: data.name,
                        image: data.image,
                        isActive: (_a = data.isActive) !== null && _a !== void 0 ? _a : true,
                    },
                });
                // Add translations if provided
                if (translations && translations.length > 0) {
                    await tx.categoryTranslation.createMany({
                        data: translations.map((translation) => ({
                            categoryId: category.id,
                            languageId: translation.languageId,
                            name: translation.name,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("createCategory", error);
        }
    }
    async updateCategory(id, data) {
        try {
            const { translations } = data, categoryData = __rest(data, ["translations"]);
            await this.prisma.$transaction(async (tx) => {
                await tx.category.update({
                    where: { id },
                    data: categoryData,
                });
                // Handle translations if provided
                if (translations && translations.length > 0) {
                    await tx.categoryTranslation.deleteMany({
                        where: { categoryId: id },
                    });
                    await tx.categoryTranslation.createMany({
                        data: translations.map((translation) => ({
                            categoryId: id,
                            languageId: translation.languageId,
                            name: translation.name,
                        })),
                    });
                }
            });
        }
        catch (error) {
            this.handleError("updateCategory", error);
        }
    }
    async findById(id, options) {
        try {
            const defaultOptions = Object.assign({ include: {
                    translations: true,
                } }, options);
            return await this.model.findUnique(Object.assign({ where: { id } }, defaultOptions));
        }
        catch (error) {
            this.handleError("findById", error);
        }
    }
};
exports.CategoryRepository = CategoryRepository;
exports.CategoryRepository = CategoryRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], CategoryRepository);
//# sourceMappingURL=category.repository.js.map