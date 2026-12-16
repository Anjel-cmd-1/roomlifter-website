import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      type = "DEMO",
      fullName,
      email,
      phone,
      hotelName,
      propertyType,
      roomCount,
      location,
      modules,
      preferredTime,
      subject,
      message,
    } = body;

    if (!fullName?.trim() || !email?.trim()) {
      return NextResponse.json({ error: "Full name and email are required." }, { status: 400 });
    }

    if (type === "DEMO") {
      if (!phone?.trim() || !hotelName?.trim() || !propertyType?.trim() || !location?.trim()) {
        return NextResponse.json({ error: "Please complete all required demo fields." }, { status: 400 });
      }
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        type,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone?.trim() || null,
        hotelName: hotelName?.trim() || null,
        propertyType: propertyType?.trim() || null,
        roomCount: roomCount ? Number(roomCount) : null,
        location: location?.trim() || null,
        modules: Array.isArray(modules) ? modules : [],
        preferredTime: preferredTime?.trim() || null,
        subject: subject?.trim() || null,
        message: message?.trim() || null,
        status: "NEW",
      },
    });

    return NextResponse.json({ id: inquiry.id, createdAt: inquiry.createdAt }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to record your inquiry right now." }, { status: 500 });
  }
}
