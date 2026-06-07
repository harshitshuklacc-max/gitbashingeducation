import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { createNotification } from "@/lib/settings";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({ name: z.string().min(2), phone: z.string().min(10), email: z.string().optional(), subject: z.string().optional(), message: z.string().min(5) });

export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());
    const inquiry = await prisma.inquiry.create({ data });
    await createNotification("inquiry", "New Inquiry Received", `${data.name}: ${data.message.slice(0, 80)}`, "/admin/inquiries");
    return NextResponse.json(inquiry, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json(await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }));
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
