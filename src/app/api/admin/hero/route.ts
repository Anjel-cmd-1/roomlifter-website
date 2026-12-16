import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const hero = await prisma.heroConfig.findUnique({ where: { id: "primary-hero" } });
  return NextResponse.json(hero);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const updated = await prisma.heroConfig.upsert({
    where: { id: "primary-hero" },
    update: {
      headline: body.headline,
      subheadline: body.subheadline,
      primaryCta: body.primaryCta,
      secondaryCta: body.secondaryCta,
      imageUrl: body.imageUrl,
      imageAlt: body.imageAlt,
    },
    create: {
      id: "primary-hero",
      headline: body.headline,
      subheadline: body.subheadline,
      primaryCta: body.primaryCta || "Book a Demo",
      secondaryCta: body.secondaryCta || "Explore Features",
      imageUrl: body.imageUrl || "/brand/hero-dashboard.svg",
      imageAlt: body.imageAlt || "RoomLifter Dashboard",
    },
  });
  return NextResponse.json(updated);
}
