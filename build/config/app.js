"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const zod_1 = require("zod");
// Load environment variables
dotenv_1.default.config();
class ConfigurationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ConfigurationError";
    }
}
// Environment variables schema
const envSchema = zod_1.z.object({
    // App
    NODE_ENV: zod_1.z
        .enum(["development", "production", "test"])
        .default("development"),
    PORT: zod_1.z.string().default("3000"),
    API_PREFIX: zod_1.z.string().default("/api"),
    // Database
    DATABASE_URL: zod_1.z.string(),
    DATABASE_POOL_SIZE: zod_1.z.string().default("10"),
    DATABASE_CONNECTION_TIMEOUT: zod_1.z.string().default("30000"),
    // AWS Configuration
    AWS_REGION: zod_1.z.string(),
    AWS_ACCESS_KEY_ID: zod_1.z.string(),
    AWS_SECRET_ACCESS_KEY: zod_1.z.string(),
    AWS_BUCKET_NAME: zod_1.z.string(),
    AWS_CLOUDFRONT_URL: zod_1.z.string().optional(),
    AWS_PRESIGNED_URL_EXPIRATION: zod_1.z.string().default("3600"), // Default 1 hour
    // JWT Auth
    JWT_SECRET: zod_1.z.string(),
    JWT_REFRESH_SECRET: zod_1.z.string().optional(),
    JWT_ACCESS_EXPIRATION: zod_1.z.string().default("1h"),
    JWT_REFRESH_EXPIRATION: zod_1.z.string().default("7d"),
    // Security
    CORS_ORIGIN: zod_1.z.string().default("*"),
    RATE_LIMIT_WINDOW_MS: zod_1.z.string().default("900000"),
    RATE_LIMIT_MAX: zod_1.z.string().default("100"),
    BCRYPT_ROUNDS: zod_1.z.string().default("12"),
    // Logging
    LOG_LEVEL: zod_1.z.enum(["error", "warn", "info", "debug"]).default("info"),
    LOG_FORMAT: zod_1.z.enum(["json", "pretty"]).default("pretty"),
    // Mailgun Configuration
    MAILGUN_API_KEY: zod_1.z.string(),
    MAILGUN_DOMAIN: zod_1.z.string(),
    MAILGUN_HOST: zod_1.z.string(),
    MAILGUN_FROM_EMAIL: zod_1.z.string(),
});
function validateEnvVars() {
    try {
        return envSchema.parse(process.env);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            const missingVars = error.issues
                .filter((issue) => issue.code === "invalid_type" && issue.received === "undefined")
                .map((issue) => issue.path.join("."));
            if (missingVars.length > 0) {
                throw new ConfigurationError(`Missing required environment variables:\n${missingVars.join("\n")}\n\nPlease check your .env file and ensure all required variables are set.`);
            }
            throw new ConfigurationError(`Configuration validation failed:\n${error.issues
                .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
                .join("\n")}`);
        }
        throw error;
    }
}
// Create the configuration object
function createConfig(env) {
    return {
        env: env.NODE_ENV,
        isProduction: env.NODE_ENV === "production",
        isDevelopment: env.NODE_ENV === "development",
        isTest: env.NODE_ENV === "test",
        app: {
            port: parseInt(env.PORT, 10),
            apiPrefix: env.API_PREFIX,
        },
        database: {
            url: env.DATABASE_URL,
            pool: {
                max: parseInt(env.DATABASE_POOL_SIZE, 10),
                connectionTimeout: parseInt(env.DATABASE_CONNECTION_TIMEOUT, 10),
            },
        },
        aws: {
            region: env.AWS_REGION,
            credentials: {
                accessKeyId: env.AWS_ACCESS_KEY_ID,
                secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
            },
            s3: {
                bucketName: env.AWS_BUCKET_NAME,
                cloudFrontUrl: env.AWS_CLOUDFRONT_URL,
                presignedUrlExpiration: parseInt(env.AWS_PRESIGNED_URL_EXPIRATION, 10),
            },
        },
        security: {
            cors: {
                origin: env.CORS_ORIGIN,
                credentials: true,
            },
            rateLimit: {
                windowMs: parseInt(env.RATE_LIMIT_WINDOW_MS, 10),
                max: parseInt(env.RATE_LIMIT_MAX, 10),
            },
            bcryptRounds: parseInt(env.BCRYPT_ROUNDS, 10),
        },
        logging: {
            level: env.LOG_LEVEL,
            format: env.LOG_FORMAT,
        },
        jwt: {
            secret: env.JWT_SECRET,
            refreshSecret: env.JWT_REFRESH_SECRET || env.JWT_SECRET,
            accessTokenExpiry: env.JWT_ACCESS_EXPIRATION,
            refreshTokenExpiry: env.JWT_REFRESH_EXPIRATION,
        },
        mailgun: {
            apiKey: env.MAILGUN_API_KEY,
            domain: env.MAILGUN_DOMAIN,
            host: env.MAILGUN_HOST,
            fromEmail: env.MAILGUN_FROM_EMAIL,
        },
    };
}
const envVars = validateEnvVars();
exports.config = createConfig(envVars);
exports.default = exports.config;
//# sourceMappingURL=app.js.map