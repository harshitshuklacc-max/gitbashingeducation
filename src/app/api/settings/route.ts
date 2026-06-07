import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/settings";

export async function GET() {
  return NextResponse.json(await getSettings());
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const data = await req.json();
    const settings = await prisma.websiteSettings.upsert({ where: { id: "default" }, update: data, create: { id: "default", ...data } });
    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}
