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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogRepository = void 0;
const tsyringe_1 = require("tsyringe");
const BaseRepository_1 = require("../BaseRepository");
let BlogRepository = class BlogRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super("blog");
    }
    /**
     * Get paginated blogs with all translations
     */
    async getAllBlogs(page, limit) {
        try {
            // Use consistent pagination calculation
            const skip = (page - 1) * limit;
            const total = await this.count();
            // Get blogs with all translations but exclude full language objects
            const blogs = await this.model.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
                include: {
                    translations: {
                        select: {
                            id: true,
                            blogId: true,
                            languageId: true,
                            title: true,
                            description: true,
                        },
                    },
                },
            });
            // Return paginated result
            return {
                items: blogs,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasNextPage: skip + limit < total,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("getAllBlogs", error);
        }
    }
    /**
     * Get blogs with or without translations based on language (original method - kept for backward compatibility)
     */
    async getBlogs(page, limit, languageCode = "en") {
        try {
            // Use consistent pagination calculation
            const skip = (page - 1) * limit;
            const total = await this.count();
            // Get blogs with or without translations based on language
            const blogs = await this.getBlogsByLanguage(skip, limit, languageCode);
            // Transform to DTOs
            const items = this.mapToBlogListDtos(blogs, languageCode);
            // Return paginated result
            return {
                items,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasNextPage: skip + limit < total,
                hasPreviousPage: page > 1,
            };
        }
        catch (error) {
            this.handleError("getBlogs", error);
        }
    }
    /**
     * Get a blog with all translations
     */
    async getBlogWithAllTranslations(id) {
        try {
            return await this.model.findUnique({
                where: { id },
                include: {
                    translations: {
                        select: {
                            id: true,
                            blogId: true,
                            languageId: true,
                            title: true,
                            description: true,
                        },
                    },
                },
            });
        }
        catch (error) {
            this.handleError("getBlogWithAllTranslations", error);
        }
    }
    /**
     * Get a single blog by ID with optional localization (original method - kept for backward compatibility)
     */
    async getBlogById(id, languageCode = "en") {
        try {
            // For English, use the base findById method
            if (languageCode === "en") {
                return (await this.findById(id));
            }
            // For other languages, include translations
            const blog = await this.model.findUnique({
                where: { id },
                include: {
                    translations: {
                        select: {
                            id: true,
                            blogId: true,
                            languageId: true,
                            title: true,
                            description: true,
                        },
                        where: {
                            language: {
                                code: languageCode,
                            },
                        },
                    },
                },
            });
            if (!blog)
                return null;
            // Map to localized format
            const translation = blog.translations[0];
            return this.mapToLocalizedBlog(blog, translation);
        }
        catch (error) {
            this.handleError("getBlogById", error);
        }
    }
    /**
     * Create a new blog with optional translations
     */
    async createBlog(data) {
        try {
            return await this.prisma.$transaction(async (prisma) => {
                // Extract core blog data
                const blogData = this.prepareBlogData(data);
                // Create blog using transaction
                const blogRecord = await prisma.blog.create({
                    data: blogData,
                });
                // Handle translations if provided
                if (data.translations && data.translations.length > 0) {
                    await this.handleTranslations(prisma, blogRecord.id, data.translations);
                }
                return blogRecord;
            });
        }
        catch (error) {
            this.handleError("createBlog", error);
        }
    }
    /**
     * Update an existing blog with optional translations
     */
    async updateBlog(id, data) {
        try {
            return await this.prisma.$transaction(async (prisma) => {
                // Extract core blog data
                const blogData = this.prepareBlogData(data);
                // Update blog using transaction
                const blogRecord = await prisma.blog.update({
                    where: { id },
                    data: Object.assign(Object.assign({}, blogData), { updatedAt: new Date() }),
                });
                // Handle translations if provided
                if (data.translations && data.translations.length > 0) {
                    await this.handleTranslations(prisma, blogRecord.id, data.translations);
                }
                return blogRecord;
            });
        }
        catch (error) {
            this.handleError("updateBlog", error);
        }
    }
    /* Private helper methods */
    /**
     * Get blogs with or without translations based on language
     */
    async getBlogsByLanguage(skip, limit, languageCode) {
        if (languageCode === "en") {
            return await this.model.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
            });
        }
        else {
            return await this.model.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
                include: {
                    translations: {
                        select: {
                            id: true,
                            blogId: true,
                            languageId: true,
                            title: true,
                            description: true,
                        },
                        where: {
                            language: {
                                code: languageCode,
                            },
                        },
                    },
                },
            });
        }
    }
    /**
     * Map database results to BlogListDto objects
     */
    mapToBlogListDtos(blogs, languageCode) {
        if (languageCode === "en") {
            return blogs;
        }
        return blogs.map((blog) => {
            var _a;
            const translation = (_a = blog.translations) === null || _a === void 0 ? void 0 : _a[0];
            return {
                id: blog.id,
                title: (translation === null || translation === void 0 ? void 0 : translation.title) || blog.title,
                description: (translation === null || translation === void 0 ? void 0 : translation.description) || blog.description,
                image: blog.image,
                readTime: blog.readTime,
                publishedDate: blog.publishedDate,
                category: blog.category,
                status: blog.status,
                createdAt: blog.createdAt,
            };
        });
    }
    /**
     * Map a blog with translation to a LocalizedBlog
     */
    mapToLocalizedBlog(blog, translation) {
        return {
            id: blog.id,
            title: (translation === null || translation === void 0 ? void 0 : translation.title) || blog.title,
            description: (translation === null || translation === void 0 ? void 0 : translation.description) || blog.description,
            image: blog.image,
            readTime: blog.readTime,
            publishedDate: blog.publishedDate,
            category: blog.category,
            status: blog.status,
            createdAt: blog.createdAt,
            updatedAt: blog.updatedAt,
        };
    }
    /**
     * Extract core blog data from DTO
     */
    prepareBlogData(data) {
        return {
            title: data.title,
            description: data.description,
            image: data.image,
            readTime: data.readTime || null,
            publishedDate: data.publishedDate || null,
            category: data.category || null,
            status: data.status || "DRAFT",
        };
    }
    /**
     * Handle creation or update of blog translations
     */
    async handleTranslations(prisma, blogId, translations) {
        if (!translations || translations.length === 0)
            return;
        for (const translation of translations) {
            await prisma.blogTranslation.upsert({
                where: {
                    blogId_languageId: {
                        blogId: blogId,
                        languageId: translation.languageId,
                    },
                },
                update: {
                    title: translation.title,
                    description: translation.description,
                },
                create: {
                    blogId: blogId,
                    languageId: translation.languageId,
                    title: translation.title,
                    description: translation.description,
                },
            });
        }
    }
};
exports.BlogRepository = BlogRepository;
exports.BlogRepository = BlogRepository = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], BlogRepository);
//# sourceMappingURL=blog.repository.js.map