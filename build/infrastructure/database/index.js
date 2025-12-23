"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prismaService = void 0;
const client_1 = require("@prisma/client");
class PrismaService {
    constructor() {
        this._prisma = new client_1.PrismaClient({
            log: ["warn", "error"],
            errorFormat: "minimal",
        });
    }
    static getInstance() {
        if (!PrismaService.instance) {
            PrismaService.instance = new PrismaService();
        }
        return PrismaService.instance;
    }
    get prisma() {
        return this._prisma;
    }
    async connect() {
        try {
            await this._prisma.$connect();
            console.log("✅ Database connection established");
        }
        catch (error) {
            console.error("❌ Database connection failed:", error);
            throw error;
        }
    }
    async disconnect() {
        await this._prisma.$disconnect();
    }
}
PrismaService.instance = null;
exports.prismaService = PrismaService.getInstance();
//# sourceMappingURL=index.js.map