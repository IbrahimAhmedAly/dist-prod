"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
require("./infrastructure/di/container");
require("./infrastructure/di/client/client.container");
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const xss_clean_1 = __importDefault(require("xss-clean"));
const compression_1 = __importDefault(require("compression"));
const cors_1 = __importDefault(require("cors"));
// import { errorConverter, errorHandler } from "./middlewares/error";
// import { ApiError } from "./utils/ApiError";
const index_1 = __importDefault(require("./api/routes/index"));
const index_2 = __importDefault(require("@/api/routes/client/index"));
const index_3 = __importDefault(require("@/api/routes/admin/index"));
const index_4 = __importDefault(require("@/api/routes/cms/index"));
const index_5 = __importDefault(require("@/api/routes/program/index"));
const index_6 = __importDefault(require("@/api/routes/ecommerce/index"));
const index_7 = __importDefault(require("@/api/routes/teacher/index"));
const index_8 = __importDefault(require("@/api/routes/users/index"));
const index_9 = __importDefault(require("@/api/routes/booking/index"));
const index_10 = __importDefault(require("@/api/routes/pos/index"));
const index_11 = __importDefault(require("@/api/routes/hr/index"));
const index_12 = __importDefault(require("@/api/routes/crm/index"));
const index_13 = __importDefault(require("@/api/routes/operation/index"));
const ApplicationError_1 = require("./utils/errors/ApplicationError");
const app = (0, express_1.default)();
// Set security HTTP headers
app.use((0, helmet_1.default)());
// Parse json request body
app.use(express_1.default.json());
// Parse urlencoded request body
app.use(express_1.default.urlencoded({ extended: true }));
// Sanitize request data
app.use((0, xss_clean_1.default)());
// Gzip compression
app.use((0, compression_1.default)());
// Enable cors
app.use((0, cors_1.default)());
app.options("*", (0, cors_1.default)());
// V1 API routes
app.use("/api/v1", index_1.default);
app.use("/api/v1/client", index_2.default);
app.use("/api/v1/admin", index_3.default);
app.use("/api/v1/admin/booking", index_9.default);
app.use("/api/v1/admin/user", index_8.default);
app.use("/api/v1/admin/cms", index_4.default);
app.use("/api/v1/admin/program", index_5.default);
app.use("/api/v1/admin/ecommerce", index_6.default);
app.use("/api/v1/admin/teacher", index_7.default);
app.use("/api/v1/admin/pos", index_10.default);
app.use("/api/v1/admin/crm", index_12.default);
app.use("/api/v1/admin/operation", index_13.default);
app.use("/api/v1/admin/hr", index_11.default);
app.get("/", (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Your API</title>
    <style>
        :root {
            --primary-color: #48bb78;
            --secondary-color: #2d3748;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes pulse {
            0% {
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(72, 187, 120, 0.4);
            }
            70% {
                transform: scale(1.05);
                box-shadow: 0 0 0 10px rgba(72, 187, 120, 0);
            }
            100% {
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(72, 187, 120, 0);
            }
        }

        @keyframes float {
            0% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-10px);
            }
            100% {
                transform: translateY(0px);
            }
        }

        @keyframes rotate {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(360deg);
            }
        }

        @keyframes gradient {
            0% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
            100% {
                background-position: 0% 50%;
            }
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            background: linear-gradient(-45deg, #f5f5f5, #e7e7e7, #f0f0f0, #ffffff);
            background-size: 400% 400%;
            animation: gradient 15s ease infinite;
        }

        .page-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 2rem;
        }

        .container {
            text-align: center;
            animation: fadeIn 1s ease-out;
            background: rgba(255, 255, 255, 0.9);
            padding: 3rem;
            border-radius: 15px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        h1 {
            color: var(--secondary-color);
            margin-bottom: 2rem;
            position: relative;
            display: inline-block;
            animation: float 3s ease-in-out infinite;
        }

        h1::before, h1::after {
            content: '{ }';
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            font-size: 1.5em;
            color: var(--primary-color);
            opacity: 0.5;
            transition: all 0.3s ease;
        }

        h1::before {
            left: -40px;
        }

        h1::after {
            right: -40px;
        }

        h1:hover::before {
            transform: translateY(-50%) rotate(180deg);
            left: -50px;
        }

        h1:hover::after {
            transform: translateY(-50%) rotate(-180deg);
            right: -50px;
        }

        .status {
            display: inline-block;
            background: var(--primary-color);
            color: white;
            padding: 0.8rem 1.5rem;
            border-radius: 25px;
            margin-top: 2rem;
            animation: pulse 2s infinite;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .status::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 150%;
            height: 150%;
            background: rgba(255, 255, 255, 0.2);
            transform: translate(-50%, -50%) rotate(45deg);
            transition: all 0.3s ease;
        }

        .status:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(72, 187, 120, 0.4);
        }

        .status:hover::before {
            animation: rotate 1s linear infinite;
        }

        .dots {
            display: inline-block;
            margin-left: 5px;
        }

        .dots span {
            display: inline-block;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background-color: white;
            margin: 0 2px;
            animation: blink 1s infinite;
        }

        .dots span:nth-child(2) {
            animation-delay: 0.2s;
        }

        .dots span:nth-child(3) {
            animation-delay: 0.4s;
        }

        @keyframes blink {
            0%, 100% { opacity: 0; }
            50% { opacity: 1; }
        }

        .api-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
            display: inline-block;
            animation: float 3s ease-in-out infinite;
        }

        .decoration {
            position: absolute;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--primary-color);
            opacity: 0.5;
        }

        @keyframes moveAround {
            0% { transform: translate(0, 0); }
            25% { transform: translate(10px, 10px); }
            50% { transform: translate(0, 20px); }
            75% { transform: translate(-10px, 10px); }
            100% { transform: translate(0, 0); }
        }

        .decoration:nth-child(1) { top: 20%; left: 20%; animation: moveAround 4s infinite; }
        .decoration:nth-child(2) { top: 20%; right: 20%; animation: moveAround 4s infinite 1s; }
        .decoration:nth-child(3) { bottom: 20%; left: 20%; animation: moveAround 4s infinite 2s; }
        .decoration:nth-child(4) { bottom: 20%; right: 20%; animation: moveAround 4s infinite 3s; }
    </style>
</head>
<body>
    <div class="page-wrapper">
        <div class="decoration"></div>
        <div class="decoration"></div>
        <div class="decoration"></div>
        <div class="decoration"></div>
        <div class="container">
            <div class="api-icon">🚀</div>
            <h1>Welcome to Your API</h1>
            <div class="status">
                Server is running
                <div class="dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`);
});
// Health check endpoint
// app.get("/health-check", (req: Request, res: Response) => {
//   res.send("Beating...🚀");
// });
// Send back a 404 error for any unknown api request
app.use((req, res, next) => {
    next(ApplicationError_1.ApplicationError.NotFound("Not found"));
});
// Convert error to ApiError, if needed
// app.use(errorConverter);
// Handle error
// app.use(errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map