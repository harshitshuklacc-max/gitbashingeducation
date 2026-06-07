import { NextResponse } from "next/server";
import { getSettings } from "@/lib/settings";
import { getLogoUrl, getHeroImageUrl, getBuildingImages } from "@/lib/cloudinary-assets";

export async function GET() {
  try {
    const s = await getSettings();
    return NextResponse.json({
      siteName: s.siteName,
      tagline: s.tagline,
      logoUrl: s.logoUrl || getLogoUrl(),
      heroImageUrl: s.heroImageUrl || getHeroImageUrl(),
      buildingImages: s.buildingImages?.length ? s.buildingImages : getBuildingImages(),
      phone: s.phone,
      whatsapp: s.whatsapp,
      instagram: s.instagram,
    });
  } catch {
    return NextResponse.json({
      siteName: "Education Hub Chhattisgarh",
      tagline: "Your Gateway to Academic Success",
      logoUrl: getLogoUrl(),
      heroImageUrl: getHeroImageUrl(),
      buildingImages: getBuildingImages(),
      phone: "9098888246",
      whatsapp: "9098888246",
      instagram: "education_hub_korba_bsp_janjgi",
    });
  }
}
