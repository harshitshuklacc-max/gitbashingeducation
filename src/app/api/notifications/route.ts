import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const [unread, notifications] = await Promise.all([
    prisma.notification.count({ where: { isRead: false } }),
    prisma.notification.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
  ]);
  return NextResponse.json({ unread, notifications });
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const { id, markAllRead } = await req.json();
    if (markAllRead) {
      await prisma.notification.updateMany({ where: { isRead: false }, data: { isRead: true } });
    } else if (id) {
      await prisma.notification.update({ where: { id }, data: { isRead: true } });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}
