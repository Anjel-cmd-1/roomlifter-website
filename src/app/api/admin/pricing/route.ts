import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const [plans, addons, categories, calcConfig] = await Promise.all([
    prisma.pricingPlan.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.pricingAddon.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.comparisonCategory.findMany({
      orderBy: { displayOrder: "asc" },
      include: { rows: { orderBy: { displayOrder: "asc" } } },
    }),
    prisma.calculatorConfig.findUnique({ where: { id: "default-calc" } }),
  ]);
  return NextResponse.json({ plans, addons, categories, calcConfig });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { entity, data } = body;

  if (entity === "plan") {
    const plan = await prisma.pricingPlan.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        monthlyPrice: data.monthlyPrice !== "" && data.monthlyPrice !== null ? Number(data.monthlyPrice) : null,
        annualPrice: data.annualPrice !== "" && data.annualPrice !== null ? Number(data.annualPrice) : null,
        billingNote: data.billingNote || "per property / month",
        includedModules: data.includedModules || [],
        keyFeatures: data.keyFeatures || [],
        propertyFit: data.propertyFit || "",
        isRecommended: Boolean(data.isRecommended),
        isPublished: data.isPublished !== false,
        displayOrder: Number(data.displayOrder || 0),
      },
    });
    return NextResponse.json(plan);
  }

  if (entity === "addon") {
    const addon = await prisma.pricingAddon.create({
      data: {
        name: data.name,
        description: data.description,
        monthlyPrice: data.monthlyPrice !== "" && data.monthlyPrice !== null ? Number(data.monthlyPrice) : null,
        annualPrice: data.annualPrice !== "" && data.annualPrice !== null ? Number(data.annualPrice) : null,
        availability: data.availability || "Available on all plans",
        isActive: data.isActive !== false,
        displayOrder: Number(data.displayOrder || 0),
      },
    });
    return NextResponse.json(addon);
  }

  if (entity === "category") {
    const cat = await prisma.comparisonCategory.create({
      data: { name: data.name, displayOrder: Number(data.displayOrder || 0) },
    });
    return NextResponse.json(cat);
  }

  if (entity === "row") {
    const row = await prisma.comparisonRow.create({
      data: {
        categoryId: data.categoryId,
        featureName: data.featureName,
        description: data.description || null,
        planValues: data.planValues || {},
        displayOrder: Number(data.displayOrder || 0),
      },
    });
    return NextResponse.json(row);
  }

  return NextResponse.json({ error: "Unsupported entity" }, { status: 400 });
}

export async function PUT(req: Request) {
  const { entity, id, data } = await req.json();

  if (entity === "plan") {
    const updated = await prisma.pricingPlan.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        monthlyPrice: data.monthlyPrice !== "" && data.monthlyPrice !== null ? Number(data.monthlyPrice) : null,
        annualPrice: data.annualPrice !== "" && data.annualPrice !== null ? Number(data.annualPrice) : null,
        billingNote: data.billingNote,
        keyFeatures: data.keyFeatures,
        propertyFit: data.propertyFit,
        isRecommended: Boolean(data.isRecommended),
        isPublished: Boolean(data.isPublished),
        displayOrder: Number(data.displayOrder || 0),
      },
    });
    return NextResponse.json(updated);
  }

  if (entity === "addon") {
    const updated = await prisma.pricingAddon.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        monthlyPrice: data.monthlyPrice !== "" && data.monthlyPrice !== null ? Number(data.monthlyPrice) : null,
        annualPrice: data.annualPrice !== "" && data.annualPrice !== null ? Number(data.annualPrice) : null,
        availability: data.availability,
        isActive: Boolean(data.isActive),
      },
    });
    return NextResponse.json(updated);
  }

  if (entity === "calculator") {
    const updated = await prisma.calculatorConfig.upsert({
      where: { id: "default-calc" },
      update: {
        isEnabled: Boolean(data.isEnabled),
        baseIncludedRooms: Number(data.baseIncludedRooms || 20),
        extraRoomMonthly: Number(data.extraRoomMonthly || 0),
      },
      create: {
        id: "default-calc",
        isEnabled: Boolean(data.isEnabled),
        baseIncludedRooms: Number(data.baseIncludedRooms || 20),
        extraRoomMonthly: Number(data.extraRoomMonthly || 0),
      },
    });
    return NextResponse.json(updated);
  }

  return NextResponse.json({ error: "Unsupported update" }, { status: 400 });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity");
  const id = searchParams.get("id");
  if (!entity || !id) return NextResponse.json({ error: "Missing parameters" }, { status: 400 });

  if (entity === "plan") await prisma.pricingPlan.delete({ where: { id } });
  if (entity === "addon") await prisma.pricingAddon.delete({ where: { id } });
  if (entity === "row") await prisma.comparisonRow.delete({ where: { id } });
  if (entity === "category") await prisma.comparisonCategory.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}
