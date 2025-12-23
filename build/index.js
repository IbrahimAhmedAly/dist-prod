"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("./register");
const app_1 = __importDefault(require("./app"));
const app_2 = require("./config/app");
const database_1 = require("./infrastructure/database");
async function bootstrap() {
    try {
        // Initialize database connection
        await database_1.prismaService.connect();
        const server = app_1.default.listen(app_2.config.app.port, () => {
            console.log(`🚀 Server running on port ${app_2.config.app.port}`);
            console.log(`⚡️ Environment: ${app_2.config.env}`);
        });
        // Graceful shutdown handling
        const gracefulShutdown = async (signal) => {
            console.log(`\n${signal} received. Starting graceful shutdown...`);
            server.close(async () => {
                try {
                    await database_1.prismaService.disconnect();
                    console.log("✅ Database connections closed");
                    process.exit(0);
                }
                catch (error) {
                    console.error("❌ Error during shutdown:", error);
                    process.exit(1);
                }
            });
        };
        // Handle various shutdown signals
        process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
        process.on("SIGINT", () => gracefulShutdown("SIGINT"));
        // Handle uncaught errors
        process.on("unhandledRejection", (error) => {
            console.error("❌ Unhandled Rejection:", error);
            gracefulShutdown("UNHANDLED REJECTION");
        });
        process.on("uncaughtException", (error) => {
            console.error("❌ Uncaught Exception:", error);
            gracefulShutdown("UNCAUGHT EXCEPTION");
        });
    }
    catch (error) {
        console.error("❌ Server startup failed:", error);
        process.exit(1);
    }
}
bootstrap();
//# sourceMappingURL=index.js.map