import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { createToken, verifyPassword } from "@/lib/auth";
import { cookies } from "next/headers";
import { z } from "zod";

const schema = z.object({ username: z.string(), password: z.string() });

export async function POST(req: Request) {
  try {
    const { username, password } = schema.parse(await req.json());
    const admin = await prisma.admin.findUnique({ where: { username } });
    if (!admin || !(await verifyPassword(password, admin.passwordHash))) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const token = await createToken(username);
    const cookieStore = await cookies();
    cookieStore.set("admin_token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_token");
  return NextResponse.json({ success: true });
}
