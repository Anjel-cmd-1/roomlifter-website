import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const initialUsername = process.env.INITIAL_ADMIN_USER || "Admin2026";
  const initialPassword = process.env.INITIAL_ADMIN_PASS || "Admin2026@a";
  const passwordHash = await bcrypt.hash(initialPassword, 12);

  await prisma.adminUser.upsert({
    where: { username: initialUsername },
    update: {},
    create: {
      username: initialUsername,
      passwordHash,
      mustChangePassword: true,
    },
  });

  await prisma.heroConfig.upsert({
    where: { id: "primary-hero" },
    update: {},
    create: {
      headline: "Smarter Hotel Operations. One Connected Platform.",
      subheadline:
        "Manage hotel operations, streamline guest services, simplify daily workflows, and gain better control of your property with RoomLifter.",
      primaryCta: "Book a Demo",
      secondaryCta: "Explore Features",
      imageUrl: "/brand/hero-dashboard.svg",
      imageAlt: "RoomLifter Hotel Management SaaS Operations Dashboard",
    },
  });

  await prisma.siteContent.upsert({
    where: { id: "site-config" },
    update: {},
    create: {},
  });

  await prisma.calculatorConfig.upsert({
    where: { id: "default-calc" },
    update: {},
    create: {
      isEnabled: true,
      baseIncludedRooms: 20,
      extraRoomMonthly: 0,
    },
  });

  const existingPlans = await prisma.pricingPlan.count();
  if (existingPlans === 0) {
    await prisma.pricingPlan.createMany({
      data: [
        {
          name: "Core Operations",
          slug: "core-operations",
          description: "Essential front desk, housekeeping, and night audit tools for single properties.",
          monthlyPrice: null,
          annualPrice: null,
          billingNote: "Configured per property",
          includedModules: ["Front Desk & Grid", "Housekeeping App", "Night Audit & Reports"],
          keyFeatures: [
            "Visual Front Desk & Room Grid",
            "Mobile Housekeeping Status Sync",
            "Automated Night Audit & Daily Reports",
            "Role-based Staff Permissions",
          ],
          propertyFit: "Small Hotels, Guesthouses & B&Bs, Motels & Lodges",
          isRecommended: false,
          isPublished: true,
          displayOrder: 1,
        },
        {
          name: "Complete Property + Dining",
          slug: "complete-property-dining",
          description: "Unified rooms, restaurant POS, kitchen KOT, and direct booking engine.",
          monthlyPrice: null,
          annualPrice: null,
          billingNote: "Configured per property",
          includedModules: [
            "Front Desk & Grid",
            "Housekeeping App",
            "Night Audit & Reports",
            "Native FoodPOS",
            "Multi-Kitchen KOT",
            "In-Room QR Dining",
            "Recipe & Inventory",
            "Direct Booking Engine",
          ],
          keyFeatures: [
            "All Core Operations Modules",
            "Native FoodPOS with Room Folio Posting",
            "Multi-Kitchen KOT & In-Room QR Dining",
            "Recipe Costing & Stock Inventory",
            "Commission-Free Direct Booking Engine",
          ],
          propertyFit: "Boutique Hotels, Resorts, Full-Service Independent Hotels",
          isRecommended: true,
          isPublished: true,
          displayOrder: 2,
        },
        {
          name: "Multi-Property Enterprise",
          slug: "multi-property-enterprise",
          description: "Centralized multi-property reservation system and consolidated group reporting.",
          monthlyPrice: null,
          annualPrice: null,
          billingNote: "Custom group agreement",
          includedModules: [
            "Front Desk & Grid",
            "Housekeeping App",
            "Night Audit & Reports",
            "Multi-Property CRS",
            "Native FoodPOS",
            "Multi-Kitchen KOT",
            "In-Room QR Dining",
            "Recipe & Inventory",
            "Direct Booking Engine",
          ],
          keyFeatures: [
            "Multi-Property CRS Central Control",
            "Cross-Property Occupancy & Ledger Views",
            "Centralized Rate & Inventory Governance",
            "Dedicated Onboarding & Architecture Setup",
          ],
          propertyFit: "Hotel Chains, Multi-Branch Resorts, Villa & Rental Groups",
          isRecommended: false,
          isPublished: true,
          displayOrder: 3,
        },
      ],
    });
  }
}

main().finally(() => prisma.$disconnect());
