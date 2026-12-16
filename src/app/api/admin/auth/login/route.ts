import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { createAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();
    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required." }, { status: 400 });
    }

    const user = await prisma.adminUser.findUnique({ where: { username: String(username).trim() } });
    if (!user) {
      return NextResponse.json({ error: "Invalid administrator credentials." }, { status: 401 });
    }

    const valid = await bcrypt.compare(String(password), user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid administrator credentials." }, { status: 401 });
    }

    await createAdminSession({
      userId: user.id,
      username: user.username,
      mustChangePassword: user.mustChangePassword,
    });

    return NextResponse.json({ ok: true, mustChangePassword: user.mustChangePassword });
  } catch {
    return NextResponse.json({ error: "Authentication service error." }, { status: 500 });
  }
}
