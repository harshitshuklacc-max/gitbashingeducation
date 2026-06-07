import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  return NextResponse.json(await prisma.branch.findMany({ orderBy: { sortOrder: "asc" } }));
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const data = await req.json();
    const branch = await prisma.branch.create({ data });
    return NextResponse.json(branch, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const { id, ...data } = await req.json();
    return NextResponse.json(await prisma.branch.update({ where: { id }, data }));
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
    const { id } = await req.json();
    await prisma.branch.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}
