"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseController = void 0;
const pagination_helper_1 = require("@/utils/helpers/pagination.helper");
const success_interceptor_1 = require("@/utils/interceptors/success.interceptor");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const pagination_interceptor_1 = require("@/utils/interceptors/pagination.interceptor");
const ApplicationError_1 = require("@/utils/errors/ApplicationError");
/**
 * Base controller class with common functionality
 */
class BaseController {
    /**
     * Handle paginated get all requests
     *
     * @param req Express request
     * @param res Express response
     * @param serviceMethod Service method to call for fetching data
     * @param defaultSearchFields Default search fields if not specified in query
     * @param successMessage Success message to return
     * @param errorMessage Error message to return on failure
     */
    async handleGetAll(req, res, serviceMethod, defaultSearchFields = [], successMessage, errorMessage) {
        try {
            // Extract query parameters
            const params = (0, pagination_helper_1.extractQueryParams)(req, defaultSearchFields);
            // Call service method
            const result = await serviceMethod(params);
            // Send paginated response
            pagination_interceptor_1.PaginationInterceptor.send(res, result.items, {
                page: result.page,
                limit: result.limit,
                totalItems: result.total,
                totalPages: result.totalPages,
            }, successMessage);
        }
        catch (error) {
            this.handleError(res, error, errorMessage);
        }
    }
    /**
     * Handle get by ID requests
     *
     * @param req Express request
     * @param res Express response
     * @param serviceMethod Service method to call for fetching data
     * @param successMessage Success message to return
     * @param errorMessage Error message to return on failure
     */
    async handleGetById(req, res, serviceMethod, successMessage, errorMessage) {
        try {
            const lang = res.locals.lang || req.headers["accept-language"] || "en";
            const data = await serviceMethod(req.params.id, lang);
            success_interceptor_1.SuccessInterceptor.send(res, data, successMessage);
        }
        catch (error) {
            this.handleError(res, error, errorMessage);
        }
    }
    /**
     * Handle create requests
     *
     * @param req Express request
     * @param res Express response
     * @param serviceMethod Service method to call for creating data
     * @param successMessage Success message to return
     * @param errorMessage Error message to return on failure
     */
    async handleCreate(req, res, serviceMethod, successMessage, errorMessage) {
        try {
            await serviceMethod(req.body);
            success_interceptor_1.SuccessInterceptor.send(res, undefined, successMessage, 201);
        }
        catch (error) {
            this.handleError(res, error, errorMessage);
        }
    }
    /**
     * Handle update requests
     *
     * @param req Express request
     * @param res Express response
     * @param serviceMethod Service method to call for updating data
     * @param successMessage Success message to return
     * @param errorMessage Error message to return on failure
     */
    async handleUpdate(req, res, serviceMethod, successMessage, errorMessage) {
        try {
            await serviceMethod(req.params.id, req.body);
            success_interceptor_1.SuccessInterceptor.send(res, undefined, successMessage);
        }
        catch (error) {
            this.handleError(res, error, errorMessage);
        }
    }
    /**
     * Handle delete requests
     *
     * @param req Express request
     * @param res Express response
     * @param serviceMethod Service method to call for deleting data
     * @param successMessage Success message to return
     * @param errorMessage Error message to return on failure
     */
    async handleDelete(req, res, serviceMethod, successMessage, errorMessage) {
        try {
            await serviceMethod(req.params.id);
            success_interceptor_1.SuccessInterceptor.send(res, undefined, successMessage);
        }
        catch (error) {
            this.handleError(res, error, errorMessage);
        }
    }
    /**
     * Common error handling logic
     */
    handleError(res, error, fallbackMessage) {
        if (error instanceof ApplicationError_1.ApplicationError) {
            error_interceptor_1.ErrorInterceptor.send(res, error.localizedMessage || error.message, error.statusCode);
        }
        else {
            error_interceptor_1.ErrorInterceptor.send(res, fallbackMessage, 500, undefined, error);
        }
    }
}
exports.BaseController = BaseController;
//# sourceMappingURL=BaseController.js.map