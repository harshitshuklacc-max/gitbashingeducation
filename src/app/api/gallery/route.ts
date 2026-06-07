import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/cloudinary";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  return NextResponse.json(await prisma.galleryItem.findMany({
    where: type ? { type } : undefined,
    orderBy: { sortOrder: "asc" },
  }));
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const title = formData.get("title") as string;
    const type = (formData.get("type") as string) || "image";
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });
    const bytes = await file.arrayBuffer();
    const base64 = `data:${file.type};base64,${Buffer.from(bytes).toString("base64")}`;
    const result = await uploadToCloudinary(base64, "gallery", type === "video" ? "video" : "image");
    const item = await prisma.galleryItem.create({
      data: { title, type, url: result.secure_url, publicId: result.public_id },
    });
    return NextResponse.json(item, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Upload failed" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
    const { id } = await req.json();
    const item = await prisma.galleryItem.findUnique({ where: { id } });
    if (item?.publicId) await deleteFromCloudinary(item.publicId, item.type === "video" ? "video" : "image");
    await prisma.galleryItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 400 });
  }
}
