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
exports.BlogService = void 0;
const tsyringe_1 = require("tsyringe");
const blog_repository_1 = require("@/infrastructure/database/repositories/cms/blog.repository");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
const messages_1 = require("@/utils/i18n/messages");
const translationValidators_1 = require("@/utils/validators/translationValidators");
let BlogService = class BlogService {
    constructor(blogRepository) {
        this.blogRepository = blogRepository;
    }
    /**
     * Create a new blog with optional translations
     */
    async createBlog(data) {
        try {
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Create blog but don't return the record
            await this.blogRepository.createBlog(data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.blog.errors.createFailed);
        }
    }
    /**
     * Update an existing blog with optional translations
     */
    async updateBlog(id, data) {
        try {
            // Verify blog exists before attempting to update
            const blog = await this.blogRepository.findById(id);
            if (!blog) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.blog.errors.notFound);
            }
            // Validate no English translations in the translations array
            if (data.translations && data.translations.length > 0) {
                (0, translationValidators_1.validateNoEnglishTranslations)(data.translations);
            }
            // Update blog but don't return the record
            await this.blogRepository.updateBlog(id, data);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.blog.errors.updateFailed);
        }
    }
    /**
     * Delete a blog by ID
     */
    async deleteBlog(id) {
        try {
            const blog = await this.blogRepository.findById(id);
            if (!blog) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.blog.errors.notFound);
            }
            await this.blogRepository.delete(id);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.blog.errors.deleteFailed);
        }
    }
    /**
     * Get paginated blogs with all translations
     */
    async getBlogs(page, limit) {
        try {
            return await this.blogRepository.getAllBlogs(page, limit);
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.blog.errors.retrieveFailed);
        }
    }
    /**
     * Get a blog by ID with all translations
     */
    async getBlogById(id) {
        try {
            const blog = await this.blogRepository.getBlogWithAllTranslations(id);
            if (!blog) {
                throw ApplicationError_1.ApplicationError.NotFound(messages_1.messages.blog.errors.notFound);
            }
            return blog;
        }
        catch (error) {
            this.handleServiceError(error, messages_1.messages.blog.errors.retrieveFailed);
        }
    }
    /**
     * Standardized error handling for service methods
     */
    handleServiceError(error, defaultMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            throw error;
        }
        throw ApplicationError_1.ApplicationError.Internal(defaultMessage);
    }
};
exports.BlogService = BlogService;
exports.BlogService = BlogService = __decorate([
    (0, tsyringe_1.injectable)(),
    __param(0, (0, tsyringe_1.inject)("BlogRepository")),
    __metadata("design:paramtypes", [blog_repository_1.BlogRepository])
], BlogService);
//# sourceMappingURL=blog.service.js.map