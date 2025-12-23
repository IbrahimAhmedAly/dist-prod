"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const zod_1 = require("zod");
const error_interceptor_1 = require("@/utils/interceptors/error.interceptor");
const validateRequest = (schema, type = "body") => {
    return async (req, res, next) => {
        try {
            const lang = res.locals.lang || "en";
            const schemaToUse = typeof schema === "function" ? schema(lang) : schema;
            // Get the data to validate based on the type
            const data = type === "body" ? req.body : type === "query" ? req.query : req.params;
            // Parse the data using the schema
            const validatedData = await schemaToUse.parseAsync(data);
            // Update the request object with the validated data
            if (type === "body")
                req.body = validatedData;
            else if (type === "query")
                req.query = validatedData;
            else
                req.params = validatedData;
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const mainMessage = error.errors.length > 1
                    ? `Validation failed: ${error.errors.length} fields have errors`
                    : `Validation failed: ${error.errors[0].message}`;
                const errors = error.errors.map((err) => {
                    const currentLang = res.locals.lang || "en";
                    try {
                        const parsedMessage = JSON.parse(err.message);
                        return {
                            field: err.path.join("."),
                            message: typeof schema === "function"
                                ? parsedMessage[currentLang] // Just return the current language message
                                : parsedMessage, // For backward compatibility
                        };
                    }
                    catch (_a) {
                        return {
                            field: err.path.join("."),
                            message: err.message,
                        };
                    }
                });
                error_interceptor_1.ErrorInterceptor.send(res, typeof schema === "function"
                    ? `Validation failed: ${errors[0].message}`
                    : mainMessage, 400, errors, error);
                return;
            }
            next(error);
        }
    };
};
exports.validateRequest = validateRequest;
//# sourceMappingURL=validateRequest.js.map