"use strict";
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
exports.createPaginatedResult = exports.extractQueryParams = void 0;
/**
 * Extracts and processes pagination, filtering, and search parameters from request
 *
 * @param req Express request object
 * @param defaultSearchFields Default fields to search in if not specified
 * @returns Structured FindAllParams object
 */
const extractQueryParams = (req, defaultSearchFields = []) => {
    const _a = req.query, { page = 1, limit = 10, search, searchFields, orderBy } = _a, restQuery = __rest(_a, ["page", "limit", "search", "searchFields", "orderBy"]);
    // Build filter object from remaining query parameters
    const filters = {};
    // Process special filters
    if (restQuery.isActive !== undefined) {
        filters.isActive = restQuery.isActive === "true";
    }
    // Process other filters - adjust as needed for your application
    Object.entries(restQuery).forEach(([key, value]) => {
        if (key !== "isActive") {
            // Skip already processed special filters
            filters[key] = value;
        }
    });
    // Handle searchFields properly with type casting
    let processedSearchFields = defaultSearchFields;
    if (searchFields) {
        if (Array.isArray(searchFields)) {
            processedSearchFields = searchFields.map((field) => String(field));
        }
        else {
            processedSearchFields = [String(searchFields)];
        }
    }
    return {
        page: Number(page),
        limit: Number(limit),
        search: search,
        searchFields: processedSearchFields,
        filters,
        orderBy: orderBy ? JSON.parse(String(orderBy)) : undefined,
        lang: String(req.headers["accept-language"] || "en"),
    };
};
exports.extractQueryParams = extractQueryParams;
/**
 * Creates a standard paginated result object
 *
 * @param items Array of items for the current page
 * @param total Total number of items across all pages
 * @param page Current page number
 * @param limit Items per page
 * @returns Standardized PaginatedResult object
 */
const createPaginatedResult = (items, total, page, limit) => {
    const totalPages = Math.ceil(total / limit);
    return {
        items,
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
    };
};
exports.createPaginatedResult = createPaginatedResult;
//# sourceMappingURL=pagination.helper.js.map