"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const languageData = [
        {
            id: "en",
            code: "en",
            name: "English",
            nativeName: "English",
            isRTL: false,
            isActive: true,
        },
        {
            id: "ar",
            code: "ar",
            name: "Arabic",
            nativeName: "Arabic",
            isRTL: true,
            isActive: true,
        },
    ];
    console.log("Starting language seeding... 🌱");
    for (const language of languageData) {
        const existingLanguage = await prisma.language.findUnique({
            where: { code: language.code },
        });
        if (!existingLanguage) {
            await prisma.language.create({
                data: language,
            });
            console.log(`Created language: ${language.name} ✨`);
        }
        else {
            console.log(`Language ${language.name} already exists, skipping... ⏭️`);
        }
    }
    const totalLanguages = await prisma.language.count();
    console.log(`\nSeeding completed! Total languages: ${totalLanguages} 🎉`);
}
main()
    .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=language.seed.js.map