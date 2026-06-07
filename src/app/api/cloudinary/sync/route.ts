import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";
import prisma from "@/lib/db";
import fs from "fs";
import path from "path";
import { fileToDataUri, findPublicFile, LOGO_CANDIDATES, BUILDING_CANDIDATES } from "@/lib/media-files";

export async function POST() {
  try {
    await requireAdmin();
    const urls: { logoUrl: string | null; heroImageUrl: string | null; buildingImages: string[] } = {
      logoUrl: null,
      heroImageUrl: null,
      buildingImages: [],
    };

    const logo = findPublicFile(LOGO_CANDIDATES);
    if (logo) {
      const result = await uploadToCloudinary(fileToDataUri(logo.full), "branding");
      urls.logoUrl = result.secure_url;
    }

    const building = findPublicFile(BUILDING_CANDIDATES);
    if (building) {
      const result = await uploadToCloudinary(fileToDataUri(building.full), "buildings");
      urls.heroImageUrl = result.secure_url;
      urls.buildingImages.push(result.secure_url);
    }

    // Extra building images building-2, building-3, building-4
    for (let i = 2; i <= 4; i++) {
      const extra = findPublicFile([`building-${i}.jpg`, `building-${i}.png`, `building-${i}.jpeg`, `building-${i}.webp`, `building-${i}.svg`]);
      if (extra) {
        const result = await uploadToCloudinary(fileToDataUri(extra.full), "buildings");
        urls.buildingImages.push(result.secure_url);
      }
    }

    if (!urls.logoUrl && !urls.heroImageUrl) {
      return NextResponse.json({ error: "No images found. Save logo as public/logo.png and building as public/building-1.jpg" }, { status: 400 });
    }

    try {
      fs.writeFileSync(path.join(process.cwd(), "src/lib/cloudinary-assets.json"), JSON.stringify(urls, null, 2));
    } catch { /* read-only on Vercel */ }

    await prisma.websiteSettings.upsert({
      where: { id: "default" },
      update: { logoUrl: urls.logoUrl, heroImageUrl: urls.heroImageUrl, buildingImages: urls.buildingImages },
      create: { id: "default", logoUrl: urls.logoUrl, heroImageUrl: urls.heroImageUrl, buildingImages: urls.buildingImages },
    });

    return NextResponse.json({ success: true, urls });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Sync failed" }, { status: 400 });
  }
}
