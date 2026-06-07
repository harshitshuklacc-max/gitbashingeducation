import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { z } from "zod";

const schema = z.object({ title: z.string(), description: z.string(), category: z.string(), duration: z.string().optional(), imageUrl: z.string().optional(), features: z.array(z.string()).optional() });

export async function GET() {
  return NextResponse.json(await prisma.course.findMany({ orderBy: { sortOrder: "asc" } }));
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const data = schema.parse(await req.json());
    const course = await prisma.course.create({ data: { ...data, slug: slugify(data.title) } });
    return NextResponse.json(course, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Error" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
    const { id } = await req.json();
    await prisma.course.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const { id, ...data } = await req.json();
    const course = await prisma.course.update({ where: { id }, data });
    return NextResponse.json(course);
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}
