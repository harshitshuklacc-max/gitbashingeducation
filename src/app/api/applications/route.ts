import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { createNotification } from "@/lib/settings";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({
  studentName: z.string().min(2),
  parentName: z.string().min(2),
  mobile: z.string().min(10),
  whatsapp: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().optional(),
  classLevel: z.string().optional(),
  message: z.string().optional(),
  branchId: z.string(),
  courseId: z.string(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    const [branch, course] = await Promise.all([
      prisma.branch.findUnique({ where: { id: data.branchId } }),
      prisma.course.findUnique({ where: { id: data.courseId } }),
    ]);
    const app = await prisma.application.create({
      data: { ...data, email: data.email || null, branchName: branch?.name, courseName: course?.title, status: "New" },
    });
    await createNotification("application", "New Student Application Received", `${data.studentName} applied for ${course?.title || "a course"}`, "/admin/applications");
    return NextResponse.json(app, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Invalid data" }, { status: 400 });
  }
}

export async function GET() {
  try {
    await requireAdmin();
    const apps = await prisma.application.findMany({ orderBy: { createdAt: "desc" }, include: { branch: true, course: true } });
    return NextResponse.json(apps);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
