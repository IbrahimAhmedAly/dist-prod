"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Array of zone data with English and Arabic names
const zoneData = [
    { en: "Jahraa", ar: "الجهراء" },
    { en: "Al Sulaibiya", ar: "الصليبية" },
    { en: "Oyoun", ar: "العيون" },
    { en: "Qasr", ar: "القصر" },
    { en: "Naseem", ar: "النسيم" },
    { en: "Naeem", ar: "النعيم" },
    { en: "Waha", ar: "الواحة" },
    { en: "Taima'a", ar: "تيماء" },
    { en: "Saad Al Abdullah", ar: "سعد العبد الله" },
    { en: "Amgarah Industrial", ar: "منطقة أمغرة صناعية" },
    { en: "Andalous", ar: "الاندلس" },
    { en: "Rabia", ar: "الرابية" },
    { en: "Rehab", ar: "الرحاب" },
    { en: "Ardiya", ar: "العارضية" },
    { en: "Omariya", ar: "العمرية" },
    { en: "Firdous", ar: "الفردوس" },
    { en: "Abraq Khaitan", ar: "أبرق خيطان" },
    { en: "Jeleeb Al-shuyoukh", ar: "جليب الشيوخ" },
    { en: "South Khaitan", ar: "جنوب خيطان" },
    { en: "Sabah Alnasser", ar: "صباح الناصر" },
    { en: "Abdullah Al Mubarak Alsabah", ar: "ضاحية عبدالله المبارك" },
    { en: "Al-Dajeej", ar: "الضجيج" },
    { en: "Al-Shadadiya", ar: "الشدادية" },
    { en: "Ardiya Small Industrial", ar: "العرضية الحرفية" },
    { en: "Ardiya Storage Zone", ar: "العارضية 6" },
    { en: "Doha", ar: "الدوحة" },
    { en: "Farwaniya", ar: "الفروانية" },
    { en: "Ishbiliya", ar: "اشبيلية" },
    { en: "Khaitan", ar: "خيطان" },
    { en: "Kuwait International Airport", ar: "مطار الكويت الدولي" },
    { en: "Rai", ar: "الراي" },
    { en: "Rigai", ar: "الرقعي" },
    { en: "Sheikh Saad Aviation", ar: "مطار الشيخ سعد" },
    { en: "Ahmadi", ar: "الأحمدي" },
    { en: "Al-Riqqa", ar: "الرقة" },
    { en: "Zour", ar: "الزور" },
    { en: "Assabahiyah", ar: "الصباحية" },
    { en: "Sabah Al Ahmad", ar: "صباح الأحمد" },
    { en: "Dahar", ar: "الظهر" },
    { en: "Fahaheel", ar: "الفحيحيل" },
    { en: "Fintas", ar: "الفنطاس" },
    { en: "Mangaf", ar: "المنقف" },
    { en: "Abu Halifa", ar: "أبوحليفة" },
    { en: "Mahboula", ar: "المهبولة" },
    { en: "Jaber Al Ali", ar: "جابر العلي" },
    { en: "Ali Sabah Al salem", ar: "علي الصباح السالم" },
    { en: "Fahad Al Ahmad", ar: "فهد الأحمد" },
    { en: "Hadiya", ar: "هدية" },
    { en: "Al-Julaia'a", ar: "الجليعة" },
    { en: "Al Khairan", ar: "الخيران" },
    { en: "Al-Nuwaiseeb", ar: "النويصيب" },
    { en: "Al Wafra", ar: "الوفرة" },
    { en: "Bnaider", ar: "بنيدر" },
    { en: "Eqaila", ar: "العقيلة" },
    { en: "Shalayhat Al Dubaiya", ar: "شاليهات الضباعية" },
    { en: "Shalayhat Mina Abdullah", ar: "شاليهات ميناء عبدالله" },
    { en: "Shuiba Block 1", ar: "الشعيبة قطعة 1" },
    { en: "West Industrial Shuaiba", ar: "الشعيبة الصناعية الغربية" },
    { en: "Wista", ar: "وسطى" },
    { en: "Adan", ar: "العدان" },
    { en: "Qurain", ar: "القرين" },
    { en: "Qusor", ar: "القصور" },
    { en: "Sabah Al Salem", ar: "صباح السالم" },
    { en: "Mubarak Al-Kabeer", ar: "مبارك الكبير" },
    { en: "Abu Al Hasaniya", ar: "ابو الحصاني" },
    { en: "Abu Fatira", ar: "ابو فطيرة" },
    { en: "Al-Masayel", ar: "المسايل" },
    { en: "Fnaitees", ar: "فنيطيس" },
    { en: "Messila", ar: "المسيلة" },
    { en: "Sabhan Industrial Area", ar: "صبحان الصناعية" },
    { en: "South Wista", ar: "جنوب وسطى" },
    { en: "West of Abu Fatira Al-Herafia", ar: "غرب ابو فطرة الحرفية" },
    { en: "Khaldiya", ar: "الخالدية" },
    { en: "Bneid Al Qar", ar: "بنيد القار" },
    { en: "Kuwait Free Trade Zone", ar: "منطقة الحرة" },
    { en: "Dasma", ar: "الدسمة" },
    { en: "Daiya", ar: "الدعية" },
    { en: "Dasman", ar: "دسمان" },
    { en: "Granada", ar: "غرناطة" },
    { en: "Rawda", ar: "الروضة" },
    { en: "Surra", ar: "السرة" },
    { en: "Shamiya", ar: "الشامية" },
    { en: "Shuwaikh", ar: "الشويخ" },
    { en: "Sulaibikhat", ar: "الصليبيخات" },
    { en: "Adailiya", ar: "العديلية" },
    { en: "Faiha", ar: "الفيحاء" },
    { en: "Jaber Al Ahmad", ar: "جابر الأحمد" },
    { en: "Qadsiya", ar: "القادسية" },
    { en: "Qairawan", ar: "القيروان" },
    { en: "Kuwait city", ar: "الكويت" },
    { en: "Jibla", ar: "قبلة" },
    { en: "Mansouriya", ar: "المنصورية" },
    { en: "Nuzha", ar: "النزهة" },
    { en: "Yarmouk", ar: "اليرموك" },
    { en: "Sharq", ar: "شرق" },
    { en: "Abdullah Al-Salem", ar: "ضاحية عبد الله السالم" },
    { en: "Qortuba", ar: "قرطبة" },
    { en: "Kaifan", ar: "كيفان" },
    { en: "Mirqab", ar: "المرقاب" },
    { en: "Nadha", ar: "النهضة" },
    { en: "North West Al-Sulaibikhat", ar: "شمال غرب الصليبيخات" },
    { en: "Salhiya", ar: "الصالحية" },
    { en: "Shuwaikh Administrave", ar: "شويخ الإدارية" },
    { en: "Shuwaikh Industrial", ar: "الشويخ الصناعية" },
    { en: "Shuwaikh Industrial 1", ar: "الشويخ الصناعية 1" },
    { en: "Shuwaikh Industrial 2", ar: "الشويخ الصناعية 2" },
    { en: "Shuwaikh Industrial 3", ar: "الشويخ الصناعية 3" },
    { en: "Souk Al Mubarakeya", ar: "سوق المباركية" },
    { en: "Jabriya", ar: "الجابرية" },
    { en: "Rumaithiya", ar: "الرميثية" },
    { en: "Zahra", ar: "الزهراء" },
    { en: "Salmiya", ar: "السالمية" },
    { en: "Salam", ar: "السلام" },
    { en: "Shaab", ar: "الشعب" },
    { en: "Bayan", ar: "بيان" },
    { en: "Hateen", ar: "حطين" },
    { en: "Hawally", ar: "حولي" },
    { en: "Salwa", ar: "سلوى" },
    { en: "Mishref", ar: "مشرف" },
    { en: "Al-Bidea", ar: "البدع" },
    { en: "Al-Siddeq", ar: "الصديق" },
    { en: "Anjefa", ar: "النجفة" },
    { en: "Maidan Hawally", ar: "ميدان حولي" },
    { en: "Mubarak Al-Abdullah", ar: "مبارك العبدالله" },
    { en: "Shuhada", ar: "الشهداء" },
];
async function seedZones() {
    console.log("Starting zone seeding process...");
    let createdCount = 0;
    let existingCount = 0;
    for (const zone of zoneData) {
        try {
            // Check if zone already exists by English name
            const existingZone = await prisma.zone.findFirst({
                where: { name: zone.en },
            });
            if (!existingZone) {
                // Create the zone with English name as the default
                const newZone = await prisma.zone.create({
                    data: {
                        name: zone.en,
                        translations: {
                            create: [
                                {
                                    languageId: "ar",
                                    name: zone.ar,
                                },
                            ],
                        },
                    },
                });
                console.log(`✅ Created zone: ${zone.en} (${zone.ar})`);
                createdCount++;
            }
            else {
                console.log(`ℹ️ Zone already exists: ${zone.en}`);
                // Check if Arabic translation exists
                const arTranslation = await prisma.zoneTranslation.findFirst({
                    where: {
                        zoneId: existingZone.id,
                        languageId: "ar",
                    },
                });
                // If Arabic translation doesn't exist, create it
                if (!arTranslation) {
                    await prisma.zoneTranslation.create({
                        data: {
                            zoneId: existingZone.id,
                            languageId: "ar",
                            name: zone.ar,
                        },
                    });
                    console.log(`✅ Added Arabic translation for: ${zone.en}`);
                }
                existingCount++;
            }
        }
        catch (error) {
            console.error(`❌ Error creating zone ${zone.en}:`, error);
        }
    }
    console.log("\nZone seeding completed!");
    console.log(`📊 Summary:`);
    console.log(`   - Total zones processed: ${zoneData.length}`);
    console.log(`   - New zones created: ${createdCount}`);
    console.log(`   - Existing zones found: ${existingCount}`);
}
// Main function to run the seeder
async function main() {
    try {
        console.log("🚀 Starting database seed process");
        await seedZones();
        console.log("✅ Seeding completed successfully");
    }
    catch (error) {
        console.error("❌ Seeding failed:", error);
    }
    finally {
        await prisma.$disconnect();
        console.log("🔄 Database connection closed");
    }
}
// Execute the seeder
main();
//# sourceMappingURL=zones.seed.js.map