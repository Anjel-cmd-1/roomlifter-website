import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const list = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(list);
}

export async function PATCH(req: Request) {
  const { id, status, internalNotes } = await req.json();
  const updated = await prisma.inquiry.update({
    where: { id },
    data: {
      ...(status ? { status } : {}),
      ...(internalNotes !== undefined ? { internalNotes } : {}),
    },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  await prisma.inquiry.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
