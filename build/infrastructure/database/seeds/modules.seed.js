"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    // Clear existing data
    await prisma.module.deleteMany();
    // Create main modules first
    const adminManagement = await prisma.module.create({
        data: {
            name: "ADMIN_MANAGEMENT",
            displayName: "Admin Management",
        },
    });
    // Create ALERTS as a parent module with children
    const alerts = await prisma.module.create({
        data: {
            name: "ALERTS",
            displayName: "Alerts",
            children: {
                create: [
                    { name: "DOCUMENTS", displayName: "Documents" },
                    { name: "ATTENDANCE", displayName: "Attendance" },
                ],
            },
        },
    });
    const posManagement = await prisma.module.create({
        data: {
            name: "POS_MANAGEMENT",
            displayName: "POS Management",
            children: {
                create: [
                    { name: "POS", displayName: "POS" },
                    {
                        name: "POS_REPORTS",
                        displayName: "POS Reports",
                    },
                    {
                        name: "EFFECTIVE_USERS",
                        displayName: "Effective Users",
                    },
                ],
            },
        },
    });
    const operationManagement = await prisma.module.create({
        data: {
            name: "OPERATION_MANAGEMENT",
            displayName: "Operation Management",
            children: {
                create: [
                    { name: "OPERATIONS", displayName: "Operations" },
                    { name: "VEHICLES", displayName: "Vehicles" },
                    {
                        name: "SUPPORT_SERVICES",
                        displayName: "Support Services",
                    },
                    { name: "MONITORING", displayName: "Monitoring" },
                    {
                        name: "MEDICAL_CARE",
                        displayName: "Medical Care",
                    },
                ],
            },
        },
    });
    const programManagement = await prisma.module.create({
        data: {
            name: "PROGRAM_MANAGEMENT",
            displayName: "Program Management",
            children: {
                create: [
                    {
                        name: "SUPERVISORS",
                        displayName: "Supervisors",
                    },
                    { name: "EDUCATION", displayName: "Education" },
                    {
                        name: "ENTERTAINMENT",
                        displayName: "Entertainment",
                    },
                    { name: "GROUPS", displayName: "Groups" },
                    {
                        name: "NIGHT_REVISION",
                        displayName: "Night Revision",
                    },
                    {
                        name: "EARLY_LEAVE_EMERGENCY",
                        displayName: "Early Leave & Emergency",
                    },
                ],
            },
        },
    });
    const users = await prisma.module.create({
        data: {
            name: "USERS",
            displayName: "Users",
        },
    });
    const teacherManagement = await prisma.module.create({
        data: {
            name: "TEACHER_MANAGEMENT",
            displayName: "Teacher Management",
            children: {
                create: [
                    { name: "ZONES", displayName: "Zones" },
                    {
                        name: "EXECUTIVE_PLAN",
                        displayName: "Executive Plan",
                    },
                    { name: "TEACHERS", displayName: "Teachers" },
                ],
            },
        },
    });
    const inventory = await prisma.module.create({
        data: {
            name: "INVENTORY",
            displayName: "Inventory",
            children: {
                create: [
                    { name: "STOCKS", displayName: "Stocks" },
                    { name: "PURCHASES", displayName: "Purchases" },
                    { name: "WAREHOUSE", displayName: "Warehouse" },
                ],
            },
        },
    });
    const products = await prisma.module.create({
        data: {
            name: "PRODUCTS",
            displayName: "Products",
            children: {
                create: [
                    { name: "CATEGORIES", displayName: "Categories" },
                    { name: "VARIANTS", displayName: "Variants" },
                    { name: "PRODUCTS_SUB", displayName: "Products" },
                    {
                        name: "ADD_ON_GROUP",
                        displayName: "Add On Group",
                    },
                    { name: "COUPONS", displayName: "Coupons" },
                ],
            },
        },
    });
    const financial = await prisma.module.create({
        data: {
            name: "FINANCIAL",
            displayName: "Financial",
            children: {
                create: [
                    { name: "SUPPLIERS", displayName: "Suppliers" },
                    { name: "EXPENSES", displayName: "Expenses" },
                    { name: "REVENUES", displayName: "Revenues" },
                    {
                        name: "CHART_OF_ACCOUNTS",
                        displayName: "Chart Of Accounts",
                    },
                    { name: "CONTACTS", displayName: "Contacts" },
                    {
                        name: "FINANCIAL_YEAR",
                        displayName: "Financial Year",
                    },
                ],
            },
        },
    });
    const settings = await prisma.module.create({
        data: {
            name: "SETTINGS",
            displayName: "Settings",
            children: {
                create: [
                    {
                        name: "COMPANY_LOGO",
                        displayName: "Company Logo",
                    },
                    {
                        name: "WORK_SHIFTS",
                        displayName: "Work Shifts",
                    },
                    {
                        name: "CONTRACT_TYPES",
                        displayName: "Contract Types",
                    },
                    {
                        name: "REQUEST_TYPES",
                        displayName: "Request Types",
                    },
                    { name: "ALLOWANCES", displayName: "Allowances" },
                    {
                        name: "PAYMENT_METHODS",
                        displayName: "Payment Methods",
                    },
                ],
            },
        },
    });
    const reports = await prisma.module.create({
        data: {
            name: "REPORTS",
            displayName: "Reports",
            children: {
                create: [
                    {
                        name: "SALES_REPORT",
                        displayName: "Sales Report",
                    },
                    {
                        name: "PURCHASE_REPORT",
                        displayName: "Purchase Report",
                    },
                    {
                        name: "PRODUCTS_REPORT",
                        displayName: "Products Report",
                    },
                    {
                        name: "SUPPLIERS_REPORT",
                        displayName: "Suppliers Report",
                    },
                    {
                        name: "ATTENDANCE_REPORT",
                        displayName: "Attendance Report",
                    },
                    {
                        name: "SALARIES_REPORT",
                        displayName: "Salaries Report",
                    },
                    {
                        name: "POS_REPORTS_SUB",
                        displayName: "POS Reports",
                    },
                ],
            },
        },
    });
    const crm = await prisma.module.create({
        data: {
            name: "CRM",
            displayName: "CRM",
            children: {
                create: [
                    { name: "LEADS", displayName: "Leads" },
                    { name: "DEALS", displayName: "Deals" },
                    { name: "CAMPAIGN", displayName: "Campaign" },
                    { name: "REFERRAL", displayName: "Referral" },
                    { name: "CONTACTS_CRM", displayName: "Contacts" },
                    { name: "ACTIVITY", displayName: "Activity" },
                    {
                        name: "EMAIL_TRACKING",
                        displayName: "Email Tracking",
                    },
                    { name: "COMPLAINTS", displayName: "Complaints" },
                    {
                        name: "SALES_DASHBOARD",
                        displayName: "Sales Dashboard",
                    },
                ],
            },
        },
    });
    const adminSettings = await prisma.module.create({
        data: {
            name: "ADMIN_SETTINGS",
            displayName: "Admin Settings",
            children: {
                create: [
                    {
                        name: "ORGANIZATION",
                        displayName: "Organization",
                    },
                    { name: "BRANCHES", displayName: "Branches" },
                    { name: "FACILITIES", displayName: "Facilities" },
                    { name: "HALLS", displayName: "Halls" },
                    {
                        name: "DEPARTMENTS",
                        displayName: "Departments",
                    },
                    { name: "JOB_TITLES", displayName: "Job Titles" },
                    { name: "ROLES", displayName: "Roles" },
                ],
            },
        },
    });
    const cms = await prisma.module.create({
        data: {
            name: "CMS",
            displayName: "CMS",
            children: {
                create: [
                    { name: "BLOGS", displayName: "Blogs" },
                    { name: "ABOUT", displayName: "About" },
                    { name: "GALLERY", displayName: "Gallery" },
                    { name: "CONTACT_US", displayName: "Contact Us" },
                    { name: "BANNER", displayName: "Banner" },
                    { name: "REQUESTS", displayName: "Requests" },
                    {
                        name: "PLATFORM_SOCIAL_LINKS",
                        displayName: "Platform Social Links",
                    },
                    {
                        name: "TERMS_PRIVACY",
                        displayName: "Terms & Privacy",
                    },
                ],
            },
        },
    });
    const humanResources = await prisma.module.create({
        data: {
            name: "HUMAN_RESOURCES",
            displayName: "Human Resources",
            children: {
                create: [
                    { name: "EMPLOYEES", displayName: "Employees" },
                    {
                        name: "ATTENDANCE_HR",
                        displayName: "Attendance",
                    },
                    { name: "CUSTODY", displayName: "Custody" },
                    { name: "VACATIONS", displayName: "Vacations" },
                    { name: "LOANS", displayName: "Loans" },
                    {
                        name: "ALLOWANCES_HR",
                        displayName: "Allowances",
                    },
                    { name: "SALARIES", displayName: "Salaries" },
                    { name: "HR_PLANS", displayName: "HR Plans" },
                    { name: "REQUESTS_HR", displayName: "Requests" },
                    { name: "HR_LETTERS", displayName: "HR Letters" },
                    {
                        name: "ORGANIZATION_CHART",
                        displayName: "Organization Chart",
                    },
                ],
            },
        },
    });
}
main()
    .then(() => {
    console.log("✅ Modules have been successfully seeded to the database");
})
    .catch((e) => {
    console.error("❌ Error seeding modules:", e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=modules.seed.js.map